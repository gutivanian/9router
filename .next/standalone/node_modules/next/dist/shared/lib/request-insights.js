"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    MAX_LIVE_COMPLETED_REQUEST_INSIGHTS: null,
    REQUEST_INSIGHT_PROXY_SPAN_TYPE: null,
    REQUEST_INSIGHT_REQUEST_SPAN_TYPE: null,
    REQUEST_INSIGHT_SOURCES: null,
    createRequestInsightDelta: null,
    getRequestInsightKey: null,
    getRequestInsightKind: null,
    getRequestInsightSource: null,
    isRequestInsightFor: null,
    isSameRequestInsightFetch: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    MAX_LIVE_COMPLETED_REQUEST_INSIGHTS: function() {
        return MAX_LIVE_COMPLETED_REQUEST_INSIGHTS;
    },
    REQUEST_INSIGHT_PROXY_SPAN_TYPE: function() {
        return REQUEST_INSIGHT_PROXY_SPAN_TYPE;
    },
    REQUEST_INSIGHT_REQUEST_SPAN_TYPE: function() {
        return REQUEST_INSIGHT_REQUEST_SPAN_TYPE;
    },
    REQUEST_INSIGHT_SOURCES: function() {
        return REQUEST_INSIGHT_SOURCES;
    },
    createRequestInsightDelta: function() {
        return createRequestInsightDelta;
    },
    getRequestInsightKey: function() {
        return getRequestInsightKey;
    },
    getRequestInsightKind: function() {
        return getRequestInsightKind;
    },
    getRequestInsightSource: function() {
        return getRequestInsightSource;
    },
    isRequestInsightFor: function() {
        return isRequestInsightFor;
    },
    isSameRequestInsightFetch: function() {
        return isSameRequestInsightFetch;
    }
});
const REQUEST_INSIGHT_REQUEST_SPAN_TYPE = 'BaseServer.handleRequest';
const REQUEST_INSIGHT_PROXY_SPAN_TYPE = 'Middleware.execute';
const REQUEST_INSIGHT_SOURCES = [
    'page',
    'app-route',
    'pages-api',
    'image',
    'asset',
    'proxy',
    'instant-insights',
    'unknown'
];
const MAX_REQUEST_INSIGHT_DELTA_RECORDS = 128;
function createRequestInsightDelta(request, spanOffset, fetchOffset) {
    const spans = request.spans.slice(spanOffset, spanOffset + MAX_REQUEST_INSIGHT_DELTA_RECORDS);
    return {
        ...request,
        spanOffset,
        fetchOffset,
        spans,
        fetches: request.fetches.slice(fetchOffset, fetchOffset + MAX_REQUEST_INSIGHT_DELTA_RECORDS - spans.length)
    };
}
const MAX_LIVE_COMPLETED_REQUEST_INSIGHTS = 500;
function isSameRequestInsightFetch(first, second) {
    return first.url === second.url && (first.index !== undefined && second.index !== undefined ? first.index === second.index : first.startTime === second.startTime);
}
function getRequestInsightKind(insight) {
    return insight.kind ?? 'request';
}
function getRequestInsightSource(insight) {
    if (getRequestInsightKind(insight) === 'instant-insights') {
        return 'instant-insights';
    }
    return insight.source ?? 'unknown';
}
function getRequestInsightKey(insight) {
    return `${getRequestInsightKind(insight)}:${insight.requestId}`;
}
function isRequestInsightFor(insight, requestId) {
    return insight.requestId === requestId;
}

//# sourceMappingURL=request-insights.js.map