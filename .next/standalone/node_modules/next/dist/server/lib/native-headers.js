"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    distinctHeaders: null,
    prepareNativeRequestHeaders: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    distinctHeaders: function() {
        return distinctHeaders;
    },
    prepareNativeRequestHeaders: function() {
        return prepareNativeRequestHeaders;
    }
});
const HOP_BY_HOP_HEADERS = new Set([
    'connection',
    'keep-alive',
    'proxy-authenticate',
    'proxy-authorization',
    'te',
    'trailer',
    'transfer-encoding',
    'upgrade'
]);
function distinctHeaders(message) {
    // Node's headersDistinct getter throws for names inherited from Object.prototype.
    const headers = Object.create(null);
    for(let i = 0; i < message.rawHeaders.length; i += 2){
        const name = message.rawHeaders[i].toLowerCase();
        (headers[name] ||= []).push(message.rawHeaders[i + 1]);
    }
    return headers;
}
function prepareNativeRequestHeaders(req, omitHeader) {
    var _rawValues_contentlength;
    const rawValues = distinctHeaders(req);
    const connection = String(req.headers.connection || '').toLowerCase();
    const connectionHeaders = connection ? new Set(connection.split(',').map((name)=>name.trim())) : undefined;
    const headers = Object.create(null);
    for(const name in req.headers){
        const lowerName = name.toLowerCase();
        if (!Object.hasOwn(req.headers, name) || HOP_BY_HOP_HEADERS.has(lowerName) || (connectionHeaders == null ? void 0 : connectionHeaders.has(lowerName)) || lowerName.startsWith('x-next-internal-') || lowerName === omitHeader) {
            continue;
        }
        const value = req.headers[name];
        // Node sends Cookie as one semicolon-joined field, including when the
        // original request carried multiple Cookie fields.
        if (name === 'cookie') {
            headers[name] = Array.isArray(value) ? value.join('; ') : value;
            continue;
        }
        const raw = rawValues[name];
        headers[name] = raw && raw.length > 1 && value === raw.join(', ') ? raw : value;
    }
    return {
        headers,
        hasBody: Boolean(rawValues['transfer-encoding'] || ((_rawValues_contentlength = rawValues['content-length']) == null ? void 0 : _rawValues_contentlength.some((value)=>Number(value) > 0)))
    };
}

//# sourceMappingURL=native-headers.js.map