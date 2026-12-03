"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OptionalPeerDependencyResolverPlugin", {
    enumerable: true,
    get: function() {
        return OptionalPeerDependencyResolverPlugin;
    }
});
const pluginSymbol = Symbol('OptionalPeerDependencyResolverPlugin');
class OptionalPeerDependencyResolverPlugin {
    apply(resolver) {
        const target = resolver.ensureHook('raw-module');
        target.tapAsync('OptionalPeerDependencyResolverPlugin', (request, resolveContext, callback)=>{
            // if we've already recursed into this plugin, we want to skip it
            // TODO(as-any): pre-existing cast, not yet reviewed
            // eslint-disable-next-line @next/internal/no-as-any
            if (request[pluginSymbol]) {
                return callback();
            }
            // Pop the stack to prevent the recursion check. Webpack's bundled
            // resolver exposes a Set while external resolver versions can expose
            // a stack with a pop method.
            if (resolveContext.stack) {
                const stack = resolveContext.stack;
                if (typeof stack.delete === 'function') {
                    stack.delete(Array.from(stack).pop());
                } else {
                    stack.pop == null ? void 0 : stack.pop.call(stack);
                }
            }
            resolver.doResolve(target, // when we call doResolve again, we need to make sure we don't
            // recurse into this plugin again
            // TODO(as-any): pre-existing cast, not yet reviewed
            // eslint-disable-next-line @next/internal/no-as-any
            {
                ...request,
                [pluginSymbol]: true
            }, null, resolveContext, (err, result)=>{
                var _request_descriptionFileData;
                if (!result && (request == null ? void 0 : (_request_descriptionFileData = request.descriptionFileData) == null ? void 0 : _request_descriptionFileData.peerDependenciesMeta) && request.request) {
                    const peerDependenciesMeta = request.descriptionFileData.peerDependenciesMeta;
                    const isOptional = peerDependenciesMeta && peerDependenciesMeta[request.request] && peerDependenciesMeta[request.request].optional;
                    if (isOptional) {
                        return callback(null, {
                            path: false
                        });
                    }
                }
                return callback(err, result);
            });
        });
    }
}

//# sourceMappingURL=optional-peer-dependency-resolve-plugin.js.map