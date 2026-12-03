"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    getRequestInsightsIdentity: null,
    resolveRequestInsightsIdentity: null,
    runWithRequestInsightsIdentity: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    getRequestInsightsIdentity: function() {
        return getRequestInsightsIdentity;
    },
    resolveRequestInsightsIdentity: function() {
        return resolveRequestInsightsIdentity;
    },
    runWithRequestInsightsIdentity: function() {
        return runWithRequestInsightsIdentity;
    }
});
const _asynclocalstorage = require("../../app-render/async-local-storage");
const _devrequestid = require("../dev-request-id");
function resolveRequestInsightsIdentity({ previousIdentity, requestIdHeader, htmlRequestIdHeader, url, createRequestId }) {
    if (previousIdentity) {
        return previousIdentity;
    }
    const requestId = createRequestId();
    const identity = {
        requestId,
        debugRequestId: (0, _devrequestid.getValidatedDevRequestId)(requestIdHeader),
        htmlRequestId: (0, _devrequestid.getValidatedDevHtmlRequestId)(htmlRequestIdHeader) ?? requestId,
        url
    };
    if (process.env.__NEXT_DEV_SERVER) {
        const { startRequestInsight } = require('./request-insights');
        startRequestInsight(identity);
        return identity;
    } else {
        return identity;
    }
}
// This storage covers the part of BaseServer request handling that runs before
// App Render creates workAsyncStorage. Once available, workStore remains the
// primary identity source for locally recorded spans.
function getRequestInsightsIdentityStorage() {
    return (0, _asynclocalstorage.getOrCreateGlobalAsyncLocalStorage)('request-insights-identity-storage');
}
function runWithRequestInsightsIdentity(identity, fn) {
    return getRequestInsightsIdentityStorage().run(identity, fn);
}
function getRequestInsightsIdentity() {
    return getRequestInsightsIdentityStorage().getStore();
}

//# sourceMappingURL=request-insights-identity.js.map