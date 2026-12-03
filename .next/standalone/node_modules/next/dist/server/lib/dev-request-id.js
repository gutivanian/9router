"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    filterInvalidDevRequestIdHeaders: null,
    getValidatedDevHtmlRequestId: null,
    getValidatedDevRequestId: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    filterInvalidDevRequestIdHeaders: function() {
        return filterInvalidDevRequestIdHeaders;
    },
    getValidatedDevHtmlRequestId: function() {
        return getValidatedDevHtmlRequestId;
    },
    getValidatedDevRequestId: function() {
        return getValidatedDevRequestId;
    }
});
const _approuterheaders = require("../../client/components/app-router-headers");
const REQUEST_ID_PATTERN = /^[0-9a-f]{1,8}$/;
const HTML_REQUEST_ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;
function getValidatedDevRequestId(value) {
    return typeof value === 'string' && REQUEST_ID_PATTERN.test(value) ? value : undefined;
}
function getValidatedDevHtmlRequestId(value) {
    return typeof value === 'string' && HTML_REQUEST_ID_PATTERN.test(value) ? value : undefined;
}
function filterInvalidDevRequestIdHeaders(headers) {
    if (headers[_approuterheaders.NEXT_REQUEST_ID_HEADER] !== undefined && getValidatedDevRequestId(headers[_approuterheaders.NEXT_REQUEST_ID_HEADER]) === undefined) {
        delete headers[_approuterheaders.NEXT_REQUEST_ID_HEADER];
    }
    if (headers[_approuterheaders.NEXT_HTML_REQUEST_ID_HEADER] !== undefined && getValidatedDevHtmlRequestId(headers[_approuterheaders.NEXT_HTML_REQUEST_ID_HEADER]) === undefined) {
        delete headers[_approuterheaders.NEXT_HTML_REQUEST_ID_HEADER];
    }
}

//# sourceMappingURL=dev-request-id.js.map