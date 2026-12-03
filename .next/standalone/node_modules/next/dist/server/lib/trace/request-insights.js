"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    clearRequestInsightsForTest: null,
    completeRequestInsight: null,
    getRequestInsightsSnapshot: null,
    isRequestInsightsEnabled: null,
    recordRequestInsightFetch: null,
    recordRequestInsightSource: null,
    recordRequestInsightSpan: null,
    registerRequestInsightsExporter: null,
    shouldRecordRequestInsightSpan: null,
    startRequestInsight: null,
    subscribeRequestInsights: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    clearRequestInsightsForTest: function() {
        return clearRequestInsightsForTest;
    },
    completeRequestInsight: function() {
        return completeRequestInsight;
    },
    getRequestInsightsSnapshot: function() {
        return getRequestInsightsSnapshot;
    },
    isRequestInsightsEnabled: function() {
        return _spanstore.isRequestInsightsEnabled;
    },
    recordRequestInsightFetch: function() {
        return recordRequestInsightFetch;
    },
    recordRequestInsightSource: function() {
        return recordRequestInsightSource;
    },
    recordRequestInsightSpan: function() {
        return recordRequestInsightSpan;
    },
    registerRequestInsightsExporter: function() {
        return registerRequestInsightsExporter;
    },
    shouldRecordRequestInsightSpan: function() {
        return shouldRecordRequestInsightSpan;
    },
    startRequestInsight: function() {
        return startRequestInsight;
    },
    subscribeRequestInsights: function() {
        return subscribeRequestInsights;
    }
});
const _requestinsights = require("../../../shared/lib/request-insights");
const _spanstore = require("./span-store");
const _requestinsightssummary = require("../../../shared/lib/request-insights-summary");
const _constants = require("./constants");
const MAX_REQUEST_INSIGHT_URL_LENGTH = 2048;
const MAX_REQUEST_INSIGHT_RAW_URL_LENGTH = 64 * 1024;
const REQUEST_INSIGHTS_STORE_KEY = Symbol.for('@next/request-insights-store');
const CLIENT_COMPONENT_LOADING_SPAN_TYPE = 'NextNodeServer.clientComponentLoading';
const REDACTED_VALUE = 'redacted';
const SAFE_SPAN_ATTRIBUTE_KEYS = new Set([
    'http.method',
    'http.route',
    'http.status_code',
    'http.url',
    'net.peer.name',
    'net.peer.port',
    'next.fetch.cache_reason',
    'next.fetch.cache_status',
    'next.fetch.idx',
    'next.route',
    'next.request_insights.omitted_spans',
    'next.rsc',
    'next.segment',
    'next.span_category',
    'next.span_name',
    'next.span_type'
]);
class InMemoryRequestInsightsStore {
    startRequest(identity) {
        var _this_requests_get;
        if (!identity.requestId) {
            return;
        }
        const insightKey = (0, _requestinsights.getRequestInsightKey)({
            requestId: identity.requestId,
            kind: identity.kind
        });
        if (((_this_requests_get = this.requests.get(insightKey)) == null ? void 0 : _this_requests_get.completedAt) === undefined) {
            this.activeRequests.add(insightKey);
        }
    }
    recordSpan(span, shouldNotify = true) {
        var _span_attributes;
        if (!span.requestId) {
            return;
        }
        const recordedSpan = sanitizeRecordedSpan(span);
        const fetch = getFetchInsight(span) ?? undefined;
        const insight = this.getOrCreateRequest({
            requestId: span.requestId,
            kind: span.requestInsightKind,
            source: span.requestInsightSource,
            proxyStatus: span.requestInsightProxyStatus,
            htmlRequestId: span.htmlRequestId,
            route: span.route,
            url: span.url
        }, span.startTime ?? span.timestamp);
        if (!insight) {
            return;
        }
        const spanStartTime = span.startTime ?? span.timestamp;
        insight.htmlRequestId = span.htmlRequestId ?? insight.htmlRequestId;
        this.updateClassification(insight, {
            kind: span.requestInsightKind,
            source: span.requestInsightSource,
            proxyStatus: span.requestInsightProxyStatus
        }, span);
        insight.route = insight.route ?? span.route;
        insight.url = insight.url ?? sanitizeUrl(span.url);
        const spanType = (_span_attributes = span.attributes) == null ? void 0 : _span_attributes['next.span_type'];
        const isRequestSpan = spanType === _requestinsights.REQUEST_INSIGHT_REQUEST_SPAN_TYPE;
        if (insight.completedAt === undefined) {
            this.updateTiming(insight, spanStartTime, span.durationMs, isRequestSpan);
        }
        insight.status = insight.status === 'error' || span.status === 'error' ? 'error' : span.status === 'ok' ? 'ok' : insight.status;
        insight.spans.push(recordedSpan);
        if (fetch) this.recordFetchForInsight(insight, fetch);
        if (span.durationMs !== undefined && spanType === _constants.AppRenderSpan.instantInsights) {
            this.complete(insight, spanStartTime + span.durationMs);
        }
        if (shouldNotify) {
            this.notify(insight);
        }
        return insight;
    }
    recordSpans(spans) {
        const updatedInsights = new Set();
        for (const span of spans){
            const insight = this.recordSpan(span, false);
            if (insight) {
                updatedInsights.add(insight);
            }
        }
        for (const insight of updatedInsights){
            this.notify(insight);
        }
    }
    recordFetch(identity, fetch) {
        if (!identity.requestId) {
            return;
        }
        const sanitizedFetch = sanitizeFetchInsight(fetch);
        const fetchStartTime = fetch.startTime ?? getCurrentTimestamp();
        const insight = this.getOrCreateRequest(identity, fetchStartTime);
        if (!insight) {
            return;
        }
        if (insight.completedAt === undefined) {
            this.updateTiming(insight, fetchStartTime, fetch.durationMs, false);
        }
        this.recordFetchForInsight(insight, sanitizedFetch);
        this.notify(insight);
    }
    recordClassification(identity) {
        if (!identity.requestId) {
            return;
        }
        const insight = this.requests.get((0, _requestinsights.getRequestInsightKey)({
            requestId: identity.requestId,
            kind: identity.kind
        }));
        if (!insight) {
            return;
        }
        this.updateClassification(insight, identity);
        this.notify(insight);
    }
    completeRequest(identity) {
        if (!identity.requestId) {
            return;
        }
        const insightKey = (0, _requestinsights.getRequestInsightKey)({
            requestId: identity.requestId,
            kind: identity.kind
        });
        this.activeRequests.delete(insightKey);
        const insight = this.requests.get(insightKey);
        if (!insight || insight.completedAt !== undefined) {
            return;
        }
        this.complete(insight, getCurrentTimestamp());
        this.notify(insight);
    }
    getSnapshot() {
        return {
            requests: this.requestOrder.map((insightKey)=>this.requests.get(insightKey)).filter((request)=>request !== undefined)
        };
    }
    subscribe(listener) {
        this.listeners.add(listener);
        return ()=>{
            this.listeners.delete(listener);
        };
    }
    clear() {
        this.activeRequests.clear();
        this.requests.clear();
        this.requestTimings.clear();
        this.requestOrder.length = 0;
        this.completedRequestOrder.length = 0;
    }
    updateTiming(insight, startTime, durationMs, isRequestSpan) {
        const insightKey = (0, _requestinsights.getRequestInsightKey)(insight);
        if (isRequestSpan && durationMs !== undefined) {
            const previousTiming = this.requestTimings.get(insightKey) ?? {
                startTime,
                durationMs
            };
            const requestStart = Math.min(previousTiming.startTime, startTime);
            const requestTiming = {
                startTime: requestStart,
                durationMs: Math.max(previousTiming.startTime + previousTiming.durationMs, startTime + durationMs) - requestStart
            };
            this.requestTimings.set(insightKey, requestTiming);
            insight.startTime = requestTiming.startTime;
            insight.durationMs = requestTiming.durationMs;
            return;
        }
        const requestTiming = this.requestTimings.get(insightKey);
        if (requestTiming) {
            insight.startTime = requestTiming.startTime;
            insight.durationMs = requestTiming.durationMs;
            return;
        }
        const endTime = startTime + (durationMs ?? 0);
        const requestEndTime = insight.startTime + (insight.durationMs ?? 0);
        insight.startTime = Math.min(insight.startTime, startTime);
        insight.durationMs = Math.max(requestEndTime, endTime) - insight.startTime;
    }
    notify(insight) {
        for (const listener of this.listeners){
            listener(insight);
        }
    }
    getOrCreateRequest(identity, startTime) {
        const requestId = identity.requestId;
        const insightKey = (0, _requestinsights.getRequestInsightKey)({
            requestId,
            kind: identity.kind
        });
        let insight = this.requests.get(insightKey);
        if (!insight) {
            // Only request start can authorize a new row. Missing history may have
            // been discarded, even when a late span still carries its request ID.
            if (!this.activeRequests.has(insightKey)) {
                return;
            }
            insight = {
                requestId,
                kind: (0, _requestinsights.getRequestInsightKind)(identity),
                source: (0, _requestinsights.getRequestInsightSource)(identity),
                proxyStatus: identity.proxyStatus,
                htmlRequestId: identity.htmlRequestId ?? requestId,
                route: identity.route,
                url: sanitizeUrl(identity.url),
                startTime,
                status: 'pending',
                spans: [],
                fetches: []
            };
            this.requests.set(insightKey, insight);
            this.requestOrder.push(insightKey);
        }
        insight.htmlRequestId = identity.htmlRequestId ?? insight.htmlRequestId;
        this.updateClassification(insight, identity);
        insight.route = insight.route ?? identity.route;
        insight.url = insight.url ?? sanitizeUrl(identity.url);
        if (insight.completedAt === undefined) {
            insight.startTime = Math.min(insight.startTime, startTime);
        }
        return insight;
    }
    updateClassification(insight, identity, span) {
        const source = identity.source ?? getSourceFromSpan(span);
        insight.source = refineSource(insight.source, source);
        insight.proxyStatus = identity.proxyStatus ?? insight.proxyStatus;
    }
    recordFetchForInsight(insight, sanitizedFetch) {
        if (!insight.fetches.some((existingFetch)=>(0, _requestinsights.isSameRequestInsightFetch)(existingFetch, sanitizedFetch))) {
            insight.fetches.push(sanitizedFetch);
        }
    }
    complete(insight, completedAt) {
        if (insight.completedAt !== undefined) {
            return;
        }
        const insightKey = (0, _requestinsights.getRequestInsightKey)(insight);
        this.activeRequests.delete(insightKey);
        insight.completedAt = completedAt;
        this.completedRequestOrder.push(insightKey);
        const requestIndex = this.requestOrder.indexOf(insightKey);
        if (requestIndex !== -1) {
            this.requestOrder.splice(requestIndex, 1);
            this.requestOrder.push(insightKey);
        }
        if (this.completedRequestOrder.length <= _requestinsights.MAX_LIVE_COMPLETED_REQUEST_INSIGHTS) {
            return;
        }
        const retained = (0, _requestinsightssummary.getLatestPageRequestInsightKeys)(this.completedRequestOrder.flatMap((key)=>this.requests.get(key) ?? []));
        while(this.completedRequestOrder.length > _requestinsights.MAX_LIVE_COMPLETED_REQUEST_INSIGHTS){
            const evictIndex = this.completedRequestOrder.findIndex((key)=>!retained.has(key));
            const [completedInsightKey] = this.completedRequestOrder.splice(evictIndex, 1);
            if (completedInsightKey) {
                this.requests.delete(completedInsightKey);
                this.requestTimings.delete(completedInsightKey);
                const completedIndex = this.requestOrder.indexOf(completedInsightKey);
                if (completedIndex !== -1) {
                    this.requestOrder.splice(completedIndex, 1);
                }
            }
        }
    }
    constructor(){
        this.activeRequests = new Set();
        this.requests = new Map();
        this.requestTimings = new Map();
        this.requestOrder = [];
        this.completedRequestOrder = [];
        this.listeners = new Set();
    }
}
function registerRequestInsightsExporter() {
    (0, _spanstore.setLocalSpanExporter)({
        isEnabled: _spanstore.isRequestInsightsEnabled,
        export (spans) {
            getRequestInsightsStore().recordSpans(spans.filter((span)=>{
                var _span_attributes;
                return ((_span_attributes = span.attributes) == null ? void 0 : _span_attributes['next.span_type']) !== CLIENT_COMPONENT_LOADING_SPAN_TYPE;
            }));
        }
    });
}
function sanitizeRecordedSpan(span) {
    return {
        name: sanitizeSpanName(span),
        startTime: span.startTime ?? span.timestamp,
        durationMs: span.durationMs,
        status: span.status,
        traceId: span.traceId,
        spanId: span.spanId,
        parentSpanId: span.parentSpanId,
        attributes: sanitizeSpanAttributes(span.attributes),
        links: sanitizeSpanLinks(span.links),
        events: sanitizeSpanEvents(span.events),
        error: span.error
    };
}
function refineSource(current, candidate) {
    if (!candidate || candidate === 'unknown') {
        return current;
    }
    if (candidate === 'app-route' || candidate === 'pages-api' || candidate === 'image' || candidate === 'asset' || candidate === 'instant-insights') {
        return candidate;
    }
    if (current === 'unknown' || current === 'proxy') {
        return candidate;
    }
    return current;
}
function recordRequestInsightSpan(span) {
    if (!shouldRecordRequestInsightSpan(span)) {
        return;
    }
    getRequestInsightsStore().recordSpan(span);
}
function shouldRecordRequestInsightSpan(span) {
    var _span_attributes;
    return ((_span_attributes = span.attributes) == null ? void 0 : _span_attributes['next.span_type']) !== CLIENT_COMPONENT_LOADING_SPAN_TYPE;
}
function recordRequestInsightFetch(identity, fetch) {
    getRequestInsightsStore().recordFetch(identity, fetch);
}
function recordRequestInsightSource(identity, source) {
    getRequestInsightsStore().recordClassification({
        ...identity,
        source
    });
}
function completeRequestInsight(identity) {
    getRequestInsightsStore().completeRequest(identity);
}
function startRequestInsight(identity) {
    if ((0, _spanstore.isRequestInsightsEnabled)()) {
        getRequestInsightsStore().startRequest(identity);
    }
}
function getRequestInsightsSnapshot() {
    return getRequestInsightsStore().getSnapshot();
}
function subscribeRequestInsights(listener) {
    return getRequestInsightsStore().subscribe(listener);
}
function clearRequestInsightsForTest() {
    getRequestInsightsStore().clear();
}
function getRequestInsightsStore() {
    const globalStore = globalThis;
    return globalStore[REQUEST_INSIGHTS_STORE_KEY] ??= new InMemoryRequestInsightsStore();
}
function getFetchInsight(span) {
    const attributes = span.attributes;
    if (!attributes || attributes['next.span_type'] !== 'AppRender.fetch') {
        return null;
    }
    return {
        url: sanitizeUrl(getStringAttribute(attributes['http.url']) ?? span.url),
        method: getStringAttribute(attributes['http.method']),
        statusCode: getNumberAttribute(attributes['http.status_code']),
        startTime: span.startTime ?? span.timestamp,
        durationMs: span.durationMs,
        cacheStatus: getStringAttribute(attributes['next.fetch.cache_status']),
        cacheReason: getStringAttribute(attributes['next.fetch.cache_reason']),
        index: getNumberAttribute(attributes['next.fetch.idx'])
    };
}
function getSourceFromSpan(span) {
    var _span_attributes;
    if (!span) {
        return undefined;
    }
    const spanType = getStringAttribute((_span_attributes = span.attributes) == null ? void 0 : _span_attributes['next.span_type']);
    if (spanType === 'AppRouteRouteHandlers.runHandler') {
        return 'app-route';
    }
    if (spanType === 'Node.runHandler') {
        return 'pages-api';
    }
    if (spanType === 'NextNodeServer.imageOptimizer') {
        return 'image';
    }
    if (spanType === _requestinsights.REQUEST_INSIGHT_REQUEST_SPAN_TYPE) {
        return 'page';
    }
    if (spanType === _requestinsights.REQUEST_INSIGHT_PROXY_SPAN_TYPE) {
        return 'proxy';
    }
    return undefined;
}
function sanitizeFetchInsight(fetch) {
    return {
        ...fetch,
        url: sanitizeUrl(fetch.url)
    };
}
function getCurrentTimestamp() {
    return performance.timeOrigin + performance.now();
}
function sanitizeSpanAttributes(attributes) {
    if (!attributes) {
        return undefined;
    }
    const sanitized = {};
    const sanitizedFetchSpanName = attributes['next.span_type'] === 'AppRender.fetch' ? getSanitizedFetchSpanName(attributes) : undefined;
    for (const [key, value] of Object.entries(attributes)){
        if (!SAFE_SPAN_ATTRIBUTE_KEYS.has(key)) {
            continue;
        }
        sanitized[key] = key === 'http.url' ? sanitizeUrlAttribute(value) : key === 'next.span_name' && sanitizedFetchSpanName ? sanitizedFetchSpanName : value;
    }
    return Object.keys(sanitized).length > 0 ? sanitized : undefined;
}
function sanitizeSpanName(span) {
    var _span_attributes;
    if (((_span_attributes = span.attributes) == null ? void 0 : _span_attributes['next.span_type']) !== 'AppRender.fetch') {
        return span.name;
    }
    return getSanitizedFetchSpanName(span.attributes, span.url);
}
function getSanitizedFetchSpanName(attributes, fallbackUrl) {
    const method = getStringAttribute(attributes['http.method']);
    const url = sanitizeUrl(getStringAttribute(attributes['http.url']) ?? fallbackUrl);
    return [
        'fetch',
        method,
        url
    ].filter(Boolean).join(' ');
}
function sanitizeSpanEvents(events) {
    return events == null ? void 0 : events.map((event)=>({
            ...event,
            attributes: sanitizeSpanAttributes(event.attributes)
        }));
}
function sanitizeSpanLinks(links) {
    return links == null ? void 0 : links.map((link)=>({
            ...link,
            attributes: sanitizeSpanAttributes(link.attributes)
        }));
}
function sanitizeUrlAttribute(value) {
    return typeof value === 'string' ? sanitizeUrl(value) ?? '' : value;
}
function sanitizeUrl(value) {
    if (!value) {
        return value;
    }
    if (value.length > MAX_REQUEST_INSIGHT_RAW_URL_LENGTH) {
        return undefined;
    }
    const isProtocolRelativeUrl = value.startsWith('//');
    const isRootRelativeUrl = !isProtocolRelativeUrl && value.startsWith('/');
    const hasProtocol = /^[a-z][a-z\d+.-]*:/i.test(value);
    if (!isProtocolRelativeUrl && !isRootRelativeUrl && !hasProtocol) {
        return undefined;
    }
    try {
        const url = isProtocolRelativeUrl || isRootRelativeUrl ? new URL(value, 'http://n') : new URL(value);
        if (url.protocol !== 'http:' && url.protocol !== 'https:' && !isProtocolRelativeUrl && !isRootRelativeUrl) {
            return `${url.protocol}${REDACTED_VALUE}`;
        }
        url.username = '';
        url.password = '';
        url.hash = '';
        const hasApplicationQuery = Array.from(url.searchParams.keys()).some((name)=>name !== '_rsc');
        url.search = hasApplicationQuery ? `?query=${REDACTED_VALUE}` : '';
        const sanitizedUrl = isProtocolRelativeUrl ? `//${url.host}${url.pathname}${url.search}` : isRootRelativeUrl ? `${url.pathname}${url.search}` : url.href;
        return truncateText(sanitizedUrl, MAX_REQUEST_INSIGHT_URL_LENGTH);
    } catch  {
        return undefined;
    }
}
function truncateText(value, maxLength) {
    if (value.length <= maxLength) {
        return value;
    }
    let end = Math.max(0, maxLength - 1);
    if (end > 0) {
        const lastCharCode = value.charCodeAt(end - 1);
        if (lastCharCode >= 0xd800 && lastCharCode <= 0xdbff) {
            end--;
        }
    }
    return `${value.slice(0, end)}…`;
}
function getStringAttribute(value) {
    return typeof value === 'string' ? value : undefined;
}
function getNumberAttribute(value) {
    return typeof value === 'number' ? value : undefined;
}

//# sourceMappingURL=request-insights.js.map