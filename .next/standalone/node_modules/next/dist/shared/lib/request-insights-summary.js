"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    REQUEST_INSIGHT_FILTERS: null,
    getLatestPageRequestInsightKeys: null,
    getRequestInsightIsRsc: null,
    getRequestInsightStatusCode: null,
    getRequestInsightTags: null,
    hasRequestInsightError: null,
    hasRequestInsightProxyActivity: null,
    matchesRequestInsightFilters: null,
    summarizeRequestInsight: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    REQUEST_INSIGHT_FILTERS: function() {
        return REQUEST_INSIGHT_FILTERS;
    },
    getLatestPageRequestInsightKeys: function() {
        return getLatestPageRequestInsightKeys;
    },
    getRequestInsightIsRsc: function() {
        return getRequestInsightIsRsc;
    },
    getRequestInsightStatusCode: function() {
        return getRequestInsightStatusCode;
    },
    getRequestInsightTags: function() {
        return getRequestInsightTags;
    },
    hasRequestInsightError: function() {
        return hasRequestInsightError;
    },
    hasRequestInsightProxyActivity: function() {
        return hasRequestInsightProxyActivity;
    },
    matchesRequestInsightFilters: function() {
        return matchesRequestInsightFilters;
    },
    summarizeRequestInsight: function() {
        return summarizeRequestInsight;
    }
});
const _requestinsights = require("./request-insights");
const REQUEST_INSIGHT_FILTERS = [
    'source:page',
    'source:api',
    'source:image',
    'source:asset',
    'source:unknown',
    'representation:html',
    'representation:rsc',
    'representation:unknown',
    'activity:proxy',
    'activity:instant-insights',
    'status:error',
    'status:http-4xx',
    'status:http-5xx',
    'fetches:present',
    'fetches:none',
    'cache:hit',
    'cache:miss',
    'cache:skip',
    'cache:none'
];
function summarizeRequestInsight(request) {
    return {
        requestId: request.requestId,
        kind: request.kind,
        source: request.source,
        proxyStatus: request.proxyStatus,
        htmlRequestId: request.htmlRequestId,
        route: request.route,
        url: request.url,
        startTime: request.startTime,
        durationMs: request.durationMs,
        completedAt: request.completedAt,
        status: request.status,
        spanCount: request.spans.length,
        fetchCount: request.fetches.length,
        statusCode: getRequestInsightStatusCode(request),
        isRsc: getRequestInsightIsRsc(request),
        hasError: hasRequestInsightError(request),
        hasProxyActivity: hasRequestInsightProxyActivity(request),
        cacheStatuses: [
            ...new Set(getRequestInsightCacheStatuses(request).filter((status)=>status === 'hit' || status === 'miss' || status === 'skip'))
        ]
    };
}
function getRequestInsightStatusCode(request) {
    return getCanonicalThenAnySpanAttribute(request, 'http.status_code', (value)=>typeof value === 'number');
}
function getRequestInsightIsRsc(request) {
    // Missing or non-boolean next.rsc means the representation is unknown.
    return getCanonicalThenAnySpanAttribute(request, 'next.rsc', (value)=>typeof value === 'boolean');
}
function getLatestPageRequestInsightKeys(completedRequests) {
    let rsc;
    let html;
    for(let i = completedRequests.length - 1; i >= 0 && !(rsc && html); i--){
        const request = completedRequests[i];
        if (request.source !== 'page') continue;
        const isRsc = getRequestInsightIsRsc(request);
        if (isRsc === true) rsc ??= (0, _requestinsights.getRequestInsightKey)(request);
        else if (isRsc === false) html ??= (0, _requestinsights.getRequestInsightKey)(request);
    }
    const keys = new Set();
    if (rsc) keys.add(rsc);
    if (html) keys.add(html);
    return keys;
}
function hasRequestInsightError(request) {
    return request.status === 'error' || request.spans.some((span)=>span.status === 'error' || span.error);
}
function hasRequestInsightProxyActivity(request) {
    return (0, _requestinsights.getRequestInsightSource)(request) === 'proxy' || request.proxyStatus === 'matched' || request.spans.some((span)=>span.attributes?.['next.span_type'] === _requestinsights.REQUEST_INSIGHT_PROXY_SPAN_TYPE);
}
function getRequestInsightCacheStatuses(request) {
    return request.fetches.flatMap((fetch)=>fetch.cacheStatus ? [
            fetch.cacheStatus
        ] : []);
}
function getRequestInsightTags(request) {
    const tags = new Set();
    const source = (0, _requestinsights.getRequestInsightSource)(request);
    switch(source){
        case 'page':
            tags.add('source:page');
            break;
        case 'app-route':
        case 'pages-api':
            tags.add('source:api');
            break;
        case 'image':
            tags.add('source:image');
            break;
        case 'asset':
            tags.add('source:asset');
            break;
        case 'unknown':
            tags.add('source:unknown');
            break;
        case 'proxy':
        case 'instant-insights':
            break;
    }
    if (source === 'page') {
        const isRsc = getRequestInsightIsRsc(request);
        tags.add(isRsc === true ? 'representation:rsc' : isRsc === false ? 'representation:html' : 'representation:unknown');
    } else if (source === 'unknown') {
        tags.add('representation:unknown');
    }
    if (hasRequestInsightProxyActivity(request)) {
        tags.add('activity:proxy');
    }
    if ((0, _requestinsights.getRequestInsightKind)(request) === 'instant-insights') {
        tags.add('activity:instant-insights');
    }
    if (hasRequestInsightError(request)) {
        tags.add('status:error');
    }
    const statusCode = getRequestInsightStatusCode(request);
    if (statusCode !== undefined && statusCode >= 400 && statusCode < 500) {
        tags.add('status:http-4xx');
    } else if (statusCode !== undefined && statusCode >= 500 && statusCode < 600) {
        tags.add('status:http-5xx');
    }
    if (request.fetches.length === 0) {
        tags.add('fetches:none');
        tags.add('cache:none');
    } else {
        tags.add('fetches:present');
        for (const cacheStatus of getRequestInsightCacheStatuses(request)){
            if (cacheStatus === 'hit' || cacheStatus === 'miss' || cacheStatus === 'skip') {
                tags.add(`cache:${cacheStatus}`);
            }
        }
    }
    return tags;
}
function matchesRequestInsightFilters(request, filters) {
    const tags = getRequestInsightTags(request);
    const filtersByFacet = new Map();
    for (const filter of filters){
        const facet = filter.slice(0, filter.indexOf(':'));
        const facetFilters = filtersByFacet.get(facet);
        if (facetFilters) {
            facetFilters.push(filter);
        } else {
            filtersByFacet.set(facet, [
                filter
            ]);
        }
    }
    for (const facetFilters of filtersByFacet.values()){
        if (!facetFilters.some((filter)=>tags.has(filter))) {
            return false;
        }
    }
    return true;
}
function getCanonicalThenAnySpanAttribute(request, key, isValue) {
    let latestRequestSpan;
    let latestMatchedRouteSpan;
    for (const span of request.spans){
        if (span.attributes?.['next.span_type'] !== _requestinsights.REQUEST_INSIGHT_REQUEST_SPAN_TYPE) {
            continue;
        }
        if (!latestRequestSpan || span.startTime >= latestRequestSpan.startTime) {
            latestRequestSpan = span;
        }
        if (request.route && span.attributes?.['next.route'] === request.route && (!latestMatchedRouteSpan || span.startTime >= latestMatchedRouteSpan.startTime)) {
            latestMatchedRouteSpan = span;
        }
    }
    const canonicalValue = (latestMatchedRouteSpan ?? latestRequestSpan)?.attributes?.[key];
    if (isValue(canonicalValue)) {
        return canonicalValue;
    }
    for (const span of request.spans){
        const value = span.attributes?.[key];
        if (isValue(value)) {
            return value;
        }
    }
}

//# sourceMappingURL=request-insights-summary.js.map