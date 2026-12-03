"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    buildSwitchyardRouteTable: null,
    collectSwitchyardRouteTable: null,
    patternOf: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    buildSwitchyardRouteTable: function() {
        return buildSwitchyardRouteTable;
    },
    collectSwitchyardRouteTable: function() {
        return collectSwitchyardRouteTable;
    },
    patternOf: function() {
        return patternOf;
    }
});
const _fs = /*#__PURE__*/ _interop_require_default(require("fs"));
const _http = /*#__PURE__*/ _interop_require_default(require("http"));
const _path = /*#__PURE__*/ _interop_require_default(require("path"));
const _constants = require("../../lib/constants");
const _utils = require("./server-ipc/utils");
const _routekind = require("../route-kind");
const _getsegmentparam = require("../../shared/lib/router/utils/get-segment-param");
const _interceptionroutes = require("../../shared/lib/router/utils/interception-routes");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const VERSION = 1;
function buildSwitchyardRouteTable(input) {
    const reason = ineligibleReason(input);
    if (reason) return {
        contract: {
            version: VERSION
        },
        reason
    };
    // Headers added when a rule matches (a deploymentId adds two). One that
    // only applies under /_next/ never meets a direct request; one that
    // depends on a request header sends requests with that header to Node.
    const nodeRequestHeaders = new Set();
    for (const rule of input.onMatchHeaders){
        var _rule_has;
        const source = rule.source.startsWith(input.basePath + '/') ? rule.source.slice(input.basePath.length) : rule.source;
        if (source.startsWith('/_next/')) continue;
        const header = (_rule_has = rule.has) == null ? void 0 : _rule_has.find((condition)=>condition.type === 'header');
        if (!(header == null ? void 0 : header.key)) {
            return {
                contract: {
                    version: VERSION
                },
                reason: 'headers'
            };
        }
        nodeRequestHeaders.add(header.key.toLowerCase());
    }
    const nodeExact = new Set([
        ...input.publicFiles,
        ...input.pageFiles
    ]);
    const goExact = {};
    for (const pathname of input.appFiles){
        const route = input.appRoute(pathname);
        if ((route == null ? void 0 : route.kind) === _routekind.RouteKind.APP_ROUTE_GO) goExact[pathname] = route.page;
        else nodeExact.add(pathname);
    }
    const dynamic = [];
    for (const route of input.dynamicRoutes){
        // Pages data routes only match /_next/data/..., which always goes to Node.
        if (route.dataRouteRegex) continue;
        const pattern = patternOf(route.page);
        // Leaving one route out would change which route matches first, so a
        // pattern Switchyard can't match sends the whole app to Node, static
        // route.go routes included.
        if (!pattern) {
            return {
                contract: {
                    version: VERSION
                },
                reason: `unsupported route pattern ${route.page}`
            };
        }
        const app = input.appRoute(route.page);
        dynamic.push((app == null ? void 0 : app.kind) === _routekind.RouteKind.APP_ROUTE_GO ? {
            path: pattern,
            go: app.page
        } : {
            path: pattern
        });
    }
    if (Object.keys(goExact).length === 0 && !dynamic.some((route)=>route.go)) {
        return {
            contract: {
                version: VERSION
            },
            reason: 'no route.go routes'
        };
    }
    return {
        contract: {
            version: VERSION
        },
        maxHeaderBytes: input.maxHeaderBytes,
        compress: input.compress,
        // Next.js's own files, and the legacy static/ folder, whose contents the
        // table doesn't list.
        nodePrefixes: [
            '/_next/',
            '/static/'
        ],
        nodeRequestHeaders: [
            ...nodeRequestHeaders
        ],
        nodeExact: [
            ...nodeExact
        ].sort(),
        goExact,
        dynamic,
        direct: {
            stripRequestHeaders: [
                ...input.internalHeaders
            ],
            stripRequestHeaderPrefixes: [
                'x-next-internal-'
            ]
        }
    };
}
function ineligibleReason(input) {
    if (!input.goRoutes) return 'experimental.goRoutes is off';
    if (input.hasMiddleware) return 'proxy';
    if (input.hasInstrumentation) return 'instrumentation';
    if (input.hasI18n) return 'i18n';
    if (input.keepsInternalHeaders) return 'NEXT_PRIVATE_TEST_HEADERS';
    if (!input.useFileSystemPublicRoutes) return 'useFileSystemPublicRoutes';
    if (input.headers.length) return 'headers';
    if (input.beforeFilesRewrites.length || input.afterFilesRewrites.length) {
        return 'rewrites';
    }
    // With trailingSlash: false, Next adds its own redirects that remove a
    // trailing slash; Switchyard sends every path ending in "/" to Node.
    if (input.trailingSlash) return 'trailingSlash';
    if (input.redirects.some((redirect)=>!redirect.internal)) {
        return 'redirects';
    }
    // Not handled yet: Switchyard would have to strip the basePath.
    if (input.basePath) return 'basePath';
    return undefined;
}
function patternOf(page) {
    if (page === '/') return [];
    const segments = page.split('/').slice(1);
    const pattern = [];
    for (const [i, segment] of segments.entries()){
        // Interception markers ("(..)photo", "(.)[id]") come with rewrites of
        // their own. getSegmentParam strips the marker before reading the
        // parameter, and loses it for "(.)[[...x]]", so check first.
        if (_interceptionroutes.INTERCEPTION_ROUTE_MARKERS.some((marker)=>segment.startsWith(marker))) {
            return undefined;
        }
        const param = (0, _getsegmentparam.getSegmentParam)(segment);
        if (!param) {
            // A literal segment. Brackets getSegmentParam didn't read as a
            // parameter ("a[b]") are a form Switchyard doesn't match.
            if (segment === '' || /[[\]]/.test(segment)) return undefined;
            pattern.push(segment);
            continue;
        }
        // getSegmentParam reads "[a][b]" as one parameter named "a][b", and "[]"
        // as a parameter with an empty name; the router reads the first as
        // parameter a followed by the literal "[b]", and the second as the
        // literal "[]".
        if (!param.paramName || /[[\]]/.test(param.paramName)) return undefined;
        if (param.paramType === 'dynamic') {
            pattern.push({
                param: param.paramName
            });
        } else if (param.paramType === 'catchall' || param.paramType === 'optional-catchall') {
            // A catch-all can only end a pattern.
            if (i !== segments.length - 1) return undefined;
            pattern.push({
                rest: param.paramName,
                min: param.paramType === 'catchall' ? 1 : 0
            });
        } else {
            return undefined;
        }
    }
    return pattern;
}
function collectSwitchyardRouteTable(opts) {
    var _fsChecker_getMiddlewareMatchers;
    const { config, fsChecker } = opts;
    const serverDir = _path.default.join(opts.dir, config.distDir, 'server');
    return buildSwitchyardRouteTable({
        goRoutes: Boolean(config.experimental.goRoutes),
        basePath: config.basePath,
        hasI18n: Boolean(config.i18n),
        trailingSlash: Boolean(config.trailingSlash),
        compress: config.compress !== false,
        useFileSystemPublicRoutes: config.useFileSystemPublicRoutes !== false,
        // The router's own test for a proxy (proxy.ts, middleware or proxy.go),
        // as in router-server.ts. Without a proxy the matcher is `() => false`,
        // a function with no parameters; a real matcher takes some, so `length`
        // (the function's parameter count) tells the two apart.
        hasMiddleware: Boolean((_fsChecker_getMiddlewareMatchers = fsChecker.getMiddlewareMatchers()) == null ? void 0 : _fsChecker_getMiddlewareMatchers.length),
        hasInstrumentation: _fs.default.existsSync(_path.default.join(serverDir, `${_constants.INSTRUMENTATION_HOOK_FILENAME}.js`)),
        keepsInternalHeaders: Boolean(process.env.NEXT_PRIVATE_TEST_HEADERS),
        headers: fsChecker.headers,
        onMatchHeaders: fsChecker.onMatchHeaders,
        redirects: fsChecker.redirects,
        beforeFilesRewrites: fsChecker.rewrites.beforeFiles,
        afterFilesRewrites: fsChecker.rewrites.afterFiles,
        publicFiles: fsChecker.publicFolderItems,
        appFiles: fsChecker.appFiles,
        pageFiles: fsChecker.pageFiles,
        dynamicRoutes: fsChecker.getDynamicRoutes(),
        appRoute: (pathname)=>fsChecker.getRouteDefinition('appFile', pathname, undefined),
        internalHeaders: _utils.INTERNAL_HEADERS,
        maxHeaderBytes: _http.default.maxHeaderSize
    });
}

//# sourceMappingURL=switchyard-route-table.js.map