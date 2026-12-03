"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    readGoProxyConfig: null,
    readGoRouteConfig: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    readGoProxyConfig: function() {
        return readGoProxyConfig;
    },
    readGoRouteConfig: function() {
        return readGoRouteConfig;
    }
});
const _promises = require("fs/promises");
const _zod = require("next/dist/compiled/zod");
const _constants = require("../../lib/constants");
const _trytoparsepath = require("../../lib/try-to-parse-path");
const _escaperegexp = require("../../shared/lib/escape-regexp");
const _cookiecondition = require("../../shared/lib/router/utils/cookie-condition");
const _zod1 = require("../../shared/lib/zod");
const _middlewareconfig = require("../segment-config/middleware/middleware-config");
const appRouteTransportSuffix = `${(0, _escaperegexp.escapeStringRegexp)(_constants.RSC_SUFFIX)}|${(0, _escaperegexp.escapeStringRegexp)(_constants.RSC_SEGMENTS_DIR_SUFFIX)}/.+${(0, _escaperegexp.escapeStringRegexp)(_constants.RSC_SEGMENT_SUFFIX)}`;
const routeSchema = _zod.z.object({
    maxDuration: _zod.z.number().int().positive().optional()
}).strict();
// Like proxy.ts, a Go proxy only configures matchers.
const proxySchema = _zod.z.object({
    matcher: _middlewareconfig.MiddlewareConfigInputSchema.shape.matcher
}).strict();
function invalid(sourcePath, error) {
    return new Error(`Invalid static Go config in ${sourcePath}: ${error instanceof Error ? error.message : String(error)}`);
}
function createGoProxyMatchers(matcherOrMatchers, { basePath }) {
    const matchers = Array.isArray(matcherOrMatchers) ? matcherOrMatchers : [
        matcherOrMatchers
    ];
    return matchers.flatMap((matcher)=>{
        const { source: originalSource, ...conditions } = typeof matcher === 'string' ? {
            source: matcher
        } : matcher;
        const isRoot = originalSource === '/';
        // Match the same page through data, RSC, and segment-prefetch requests.
        const suffix = isRoot ? `(/?index|/?index\\.json|/?index(?:${appRouteTransportSuffix}))?` : `{(\\.json|${appRouteTransportSuffix})}?`;
        const source = `${basePath || ''}/:nextData(_next/data/[^/]{1,})?${originalSource}${suffix}`;
        // Expansion can make an otherwise valid literal invalid. Throw so dev can
        // fail closed and recover after an edit without terminating the server.
        const result = _middlewareconfig.SourceSchema.safeParse(source);
        if (!result.success) {
            throw (0, _zod1.formatZodError)('Failed to parse Go proxy matcher', result.error);
        }
        const compiled = {
            ...conditions,
            regexp: (0, _trytoparsepath.tryToParsePath)(result.data).regexStr,
            originalSource
        };
        const cookieNames = new Set([
            ...conditions.has || [],
            ...conditions.missing || []
        ].flatMap((condition)=>condition.type === 'cookie' ? [
                condition.key
            ] : []));
        // The platform can otherwise skip the Go executable and dispatch directly
        // to JavaScript, whose cookie parser keeps the last duplicate. These extra
        // matches only invoke the validator: it rejects the request before Proxy.
        return [
            compiled,
            ...Array.from(cookieNames, (name)=>({
                    regexp: compiled.regexp,
                    originalSource,
                    locale: conditions.locale,
                    has: [
                        {
                            type: 'header',
                            key: 'cookie',
                            value: (0, _cookiecondition.getCookieConditionDuplicatePattern)(name)
                        }
                    ]
                }))
        ];
    });
}
// Turbopack reads `var Config` from the same Go syntax analysis that discovers
// handlers, and records it in the entry's native descriptor. Nothing here parses
// Go source, so the descriptor is only available after the entry compiled.
async function readDescriptorConfig(descriptorPath, sourcePath, schema) {
    try {
        const descriptor = JSON.parse(await (0, _promises.readFile)(descriptorPath, 'utf8'));
        // An omitted config has the same meaning as omitting static declarations:
        // proxies match every path and routes use the platform's default duration.
        return schema.parse(descriptor.config ?? {});
    } catch (error) {
        throw invalid(sourcePath, error);
    }
}
function readGoRouteConfig(descriptorPath, sourcePath) {
    return readDescriptorConfig(descriptorPath, sourcePath, routeSchema);
}
async function readGoProxyConfig(descriptorPath, sourcePath, nextConfig) {
    const { matcher } = await readDescriptorConfig(descriptorPath, sourcePath, proxySchema);
    try {
        if (nextConfig.i18n) {
            throw new Error('proxy.go does not support the i18n configuration');
        }
        const matchers = createGoProxyMatchers(matcher ?? '/:path*', nextConfig);
        return {
            matchers
        };
    } catch (error) {
        throw invalid(sourcePath, error);
    }
}

//# sourceMappingURL=go-config.js.map