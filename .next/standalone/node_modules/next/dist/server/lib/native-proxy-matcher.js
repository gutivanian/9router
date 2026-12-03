"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    InvalidGoProxyRequestError: null,
    getGoProxyMatcher: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    InvalidGoProxyRequestError: function() {
        return InvalidGoProxyRequestError;
    },
    getGoProxyMatcher: function() {
        return getGoProxyMatcher;
    }
});
const _http = require("http");
const _node = require("../base-http/node");
const _getcookieparser = require("../api-utils/get-cookie-parser");
const _preparedestination = require("../../shared/lib/router/utils/prepare-destination");
const _utils = require("../../shared/lib/utils");
const _cookiecondition = require("../../shared/lib/router/utils/cookie-condition");
const _nativeheaders = require("./native-headers");
class InvalidGoProxyRequestError extends _utils.DecodeError {
    constructor(){
        super('Go proxy conditions require unambiguous request headers');
    }
}
function getGoProxyMatcher(matchers) {
    const compiled = matchers.map((matcher)=>({
            matcher,
            regexp: new RegExp(matcher.regexp)
        }));
    const cookiePatterns = new Map();
    for (const matcher of matchers){
        for (const condition of [
            ...matcher.has || [],
            ...matcher.missing || []
        ]){
            if (condition.type === 'cookie' && !cookiePatterns.has(condition.key)) {
                cookiePatterns.set(condition.key, new RegExp(`^${(0, _cookiecondition.getCookieConditionDuplicatePattern)(condition.key)}$`));
            }
        }
    }
    return (pathname, req, query)=>{
        let matched = false;
        let request;
        let originalCookies;
        for (const { matcher, regexp } of compiled){
            if (!regexp.test(pathname || '')) continue;
            if (matcher.has || matcher.missing) {
                if (!request) {
                    const original = req instanceof _node.NodeNextRequest ? req.originalRequest : req;
                    const { headers } = (0, _nativeheaders.prepareNativeRequestHeaders)({
                        headers: req.headers,
                        rawHeaders: original instanceof _http.IncomingMessage ? original.rawHeaders : []
                    });
                    // Go's Cookie methods inspect the combined Cookie field. Other
                    // repeated fields are read by Header.Get using their first value.
                    const cookies = (0, _getcookieparser.getCookieParser)(headers)();
                    for (const name of Object.keys(headers)){
                        const value = headers[name];
                        if (Array.isArray(value)) headers[name] = value[0];
                    }
                    request = {
                        headers,
                        cookies
                    };
                }
                // Go proxies can protect either runtime. A condition cannot safely
                // select a resource when Go and JavaScript would see different values.
                for (const conditions of [
                    matcher.has,
                    matcher.missing
                ]){
                    for (const condition of conditions || []){
                        let originalValue;
                        let forwardedValue;
                        if (condition.type === 'cookie') {
                            const value = req.headers.cookie;
                            const cookie = Array.isArray(value) ? value.join('; ') : value;
                            if (cookie && cookiePatterns.get(condition.key).test(cookie)) {
                                throw new InvalidGoProxyRequestError();
                            }
                            originalCookies ||= (0, _getcookieparser.getCookieParser)(req.headers)();
                            originalValue = originalCookies[condition.key];
                            forwardedValue = request.cookies[condition.key];
                        } else if (condition.type === 'header' || condition.type === 'host') {
                            const key = condition.type === 'host' ? 'host' : condition.key.toLowerCase();
                            const value = req.headers[key];
                            originalValue = Array.isArray(value) ? value.join(', ') : value;
                            forwardedValue = request.headers[key];
                        } else {
                            continue;
                        }
                        if (originalValue !== forwardedValue) {
                            throw new InvalidGoProxyRequestError();
                        }
                    }
                }
                // Validate every path-matching condition even after another matcher
                // selected the proxy. Reordering OR alternatives must not change
                // whether an ambiguous request is rejected.
                if (!matched && (0, _preparedestination.matchHas)(request, query, matcher.has, matcher.missing)) {
                    matched = true;
                }
            } else {
                matched = true;
            }
        }
        return matched;
    };
}

//# sourceMappingURL=native-proxy-matcher.js.map