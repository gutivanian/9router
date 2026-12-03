"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "installGlobalModuleLoadingHandlers", {
    enumerable: true,
    get: function() {
        return installGlobalModuleLoadingHandlers;
    }
});
const _clientcomponentrendererlogger = require("../client-component-renderer-logger");
const _workunitasyncstorageexternal = require("./work-unit-async-storage.external");
const _trackmoduleloadingexternal = require("./module-loading/track-module-loading.external");
function installGlobalModuleLoadingHandlers(ComponentMod, cacheComponents) {
    const instrumented = (0, _clientcomponentrendererlogger.wrapClientComponentLoader)(ComponentMod);
    // Track module loading like cache reads so prerendering doesn't abort early.
    const shouldTrackModuleLoading = ()=>{
        if (!cacheComponents) {
            return false;
        }
        if (process.env.__NEXT_DEV_SERVER) {
            return true;
        }
        const workUnitStore = _workunitasyncstorageexternal.workUnitAsyncStorage.getStore();
        if (!workUnitStore) {
            return false;
        }
        switch(workUnitStore.type){
            case 'prerender':
            case 'prerender-client':
            case 'validation-client':
            case 'prerender-runtime':
            case 'cache':
            case 'private-cache':
                return true;
            case 'prerender-legacy':
            case 'request':
            case 'unstable-cache':
            case 'build-time-generator':
                return false;
            default:
                workUnitStore;
        }
    };
    // @ts-expect-error
    globalThis.__next_require__ = (...args)=>{
        const exportsOrPromise = instrumented.require(...args);
        if (shouldTrackModuleLoading()) {
            (0, _trackmoduleloadingexternal.trackPendingImport)(exportsOrPromise);
        }
        return exportsOrPromise;
    };
    // @ts-expect-error
    globalThis.__next_chunk_load__ = (...args)=>{
        const loadingChunk = instrumented.loadChunk(...args);
        if (shouldTrackModuleLoading()) {
            (0, _trackmoduleloadingexternal.trackPendingChunkLoad)(loadingChunk);
        }
        return loadingChunk;
    };
}

//# sourceMappingURL=install-global-module-loading-handlers.js.map