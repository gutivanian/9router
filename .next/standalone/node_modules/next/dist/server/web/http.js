/**
 * List of valid HTTP methods that can be implemented by Next.js's Custom App
 * Routes.
 */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    HTTP_METHODS: null,
    isHTTPMethod: null,
    isNullBodyStatus: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    HTTP_METHODS: function() {
        return HTTP_METHODS;
    },
    isHTTPMethod: function() {
        return isHTTPMethod;
    },
    isNullBodyStatus: function() {
        return isNullBodyStatus;
    }
});
const HTTP_METHODS = [
    'GET',
    'HEAD',
    'OPTIONS',
    'POST',
    'PUT',
    'DELETE',
    'PATCH'
];
function isHTTPMethod(maybeMethod) {
    return HTTP_METHODS.includes(maybeMethod);
}
function isNullBodyStatus(status) {
    return status === 204 || status === 205 || status === 304;
}

//# sourceMappingURL=http.js.map