"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    ClientHookDynamicError: null,
    RENDER_STAGES_BY_DATA_KIND: null,
    applyOwnerStack: null,
    createPrerenderDataTracking: null,
    finishPrerenderDataTracking: null,
    isClientHookDynamicError: null,
    isHangingPromiseRejectionError: null,
    makeClientHookHangingPromise: null,
    makeDevtoolsIOAwarePromise: null,
    makeDynamicHangingPromise: null,
    makeFallbackParamsHangingPromise: null,
    makePrefetchHangingPromise: null,
    makePromiseFromTrigger: null,
    makeSessionDataHangingPromise: null,
    makeURLDataHangingPromise: null,
    makeUnknownRuntimeDataHangingPromise: null,
    makeUntrackedHangingPromise: null,
    trackFallbackParamsAccessed: null,
    trackIncompatibleShellContent: null,
    trackPromiseUsed: null,
    trackURLDataAccessed: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    ClientHookDynamicError: function() {
        return ClientHookDynamicError;
    },
    RENDER_STAGES_BY_DATA_KIND: function() {
        return RENDER_STAGES_BY_DATA_KIND;
    },
    applyOwnerStack: function() {
        return applyOwnerStack;
    },
    createPrerenderDataTracking: function() {
        return createPrerenderDataTracking;
    },
    finishPrerenderDataTracking: function() {
        return finishPrerenderDataTracking;
    },
    isClientHookDynamicError: function() {
        return isClientHookDynamicError;
    },
    isHangingPromiseRejectionError: function() {
        return isHangingPromiseRejectionError;
    },
    makeClientHookHangingPromise: function() {
        return makeClientHookHangingPromise;
    },
    makeDevtoolsIOAwarePromise: function() {
        return makeDevtoolsIOAwarePromise;
    },
    makeDynamicHangingPromise: function() {
        return makeDynamicHangingPromise;
    },
    makeFallbackParamsHangingPromise: function() {
        return makeFallbackParamsHangingPromise;
    },
    makePrefetchHangingPromise: function() {
        return makePrefetchHangingPromise;
    },
    makePromiseFromTrigger: function() {
        return makePromiseFromTrigger;
    },
    makeSessionDataHangingPromise: function() {
        return makeSessionDataHangingPromise;
    },
    makeURLDataHangingPromise: function() {
        return makeURLDataHangingPromise;
    },
    makeUnknownRuntimeDataHangingPromise: function() {
        return makeUnknownRuntimeDataHangingPromise;
    },
    makeUntrackedHangingPromise: function() {
        return makeUntrackedHangingPromise;
    },
    trackFallbackParamsAccessed: function() {
        return trackFallbackParamsAccessed;
    },
    trackIncompatibleShellContent: function() {
        return trackIncompatibleShellContent;
    },
    trackPromiseUsed: function() {
        return trackPromiseUsed;
    },
    trackURLDataAccessed: function() {
        return trackURLDataAccessed;
    }
});
const _invarianterror = require("../shared/lib/invariant-error");
const _promisewithresolvers = require("../shared/lib/promise-with-resolvers");
const _ensurestatic = require("./app-render/segment-config/ensure-static");
const _stagedrendering = require("./app-render/staged-rendering");
const _workasyncstorageexternal = require("./app-render/work-async-storage.external");
const _workunitasyncstorageexternal = require("./app-render/work-unit-async-storage.external");
const _runtimereactsexternal = require("./runtime-reacts.external");
function isHangingPromiseRejectionError(err) {
    if (typeof err !== 'object' || err === null || !('digest' in err)) {
        return false;
    }
    return err.digest === HANGING_PROMISE_REJECTION;
}
const HANGING_PROMISE_REJECTION = 'HANGING_PROMISE_REJECTION';
class HangingPromiseRejectionError extends Error {
    constructor(route, expression){
        super(`During prerendering, ${expression} rejects when the prerender is complete. Typically these errors are handled by React but if you move ${expression} to a different context by using \`setTimeout\`, \`after\`, or similar functions you may observe this error and you should handle it in that context. This occurred at route "${route}".`), this.route = route, this.expression = expression, this.digest = HANGING_PROMISE_REJECTION;
    }
}
const CLIENT_HOOK_DYNAMIC = 'CLIENT_HOOK_DYNAMIC';
class ClientHookDynamicError extends Error {
    constructor(route, expression){
        super(`Route "${route}": Next.js encountered URL data \`${expression}\` in a Client Component outside of \`<Suspense>\`.\n\n` + `This blocks prerendering because the value is only available at runtime.\n\n` + `Ways to fix this:\n` + `  - [stream] Wrap the component in \`<Suspense fallback={...}>\` so the hook value streams in after prerendering\n` + `  - [block] Set \`export const instant = false\` to allow a blocking route\n\n` + `Learn more: https://nextjs.org/docs/messages/blocking-prerender-client-hook`), this.digest = CLIENT_HOOK_DYNAMIC;
    }
}
function isClientHookDynamicError(err) {
    if (typeof err !== 'object' || err === null || !('digest' in err)) {
        return false;
    }
    return err.digest === CLIENT_HOOK_DYNAMIC;
}
const abortListenersBySignal = new WeakMap();
function makeDynamicHangingPromise(signal, route, expression) {
    return makeHangingPromiseWithError(signal, new HangingPromiseRejectionError(route, expression));
}
function makeUntrackedHangingPromise(signal, route, expression) {
    return makeHangingPromiseWithError(signal, new HangingPromiseRejectionError(route, expression));
}
function makeSessionDataHangingPromise(signal, route, expression, workUnitStore) {
    const promise = makeHangingPromiseWithError(signal, new HangingPromiseRejectionError(route, expression));
    return trackPromiseUsed(promise, trackSessionDataAccessed.bind(null, workUnitStore, expression));
}
function makeURLDataHangingPromise(signal, route, expression, workUnitStore) {
    const promise = makeHangingPromiseWithError(signal, new HangingPromiseRejectionError(route, expression));
    if (workUnitStore === null) {
        return promise;
    }
    return trackPromiseUsed(promise, trackURLDataAccessed.bind(null, workUnitStore, expression));
}
function makeUnknownRuntimeDataHangingPromise(signal, route, expression, workUnitStore) {
    // We don't know if this is session or URL data, i.e. if it should affect the shell
    // or only the prefetch. Track it conservatively as affecting both.
    return makeSessionDataHangingPromise(signal, route, expression, workUnitStore);
}
function makePrefetchHangingPromise(signal, route, expression) {
    return makeUntrackedHangingPromise(signal, route, expression);
}
function makeFallbackParamsHangingPromise(signal, route, expression, workUnitStore) {
    const promise = makeHangingPromiseWithError(signal, new HangingPromiseRejectionError(route, expression));
    if (workUnitStore === null) {
        return promise;
    }
    return trackPromiseUsed(promise, trackFallbackParamsAccessed.bind(null, workUnitStore, expression));
}
function createPrerenderDataTracking() {
    return {
        runtimeDataAccessed: (0, _promisewithresolvers.createPromiseWithResolvers)(),
        shouldAttemptStaticShell: true,
        shouldAttemptStaticPrefetch: true,
        shouldAttemptStaticNavigation: true
    };
}
function finishPrerenderDataTracking(prerenderDataTracking) {
    // If a runtime data access already resolved this promise, this is a no-op.
    prerenderDataTracking.runtimeDataAccessed.resolve(false);
}
/**
 * Records on a static prerender store that the render accessed a data source
 * which would have resolved in a runtime shell (or runtime prefetch).
 * No-op for all other store types.
 *
 * Prefer `makeRuntimeHangingPromise`. Use this function only when implementing
 * similar tracking and that one is not enough.
 */ function trackSessionDataAccessed(workUnitStore, expression) {
    trackRuntimeDataAccessed(workUnitStore, 1, expression);
}
function trackURLDataAccessed(workUnitStore, expression) {
    trackRuntimeDataAccessed(workUnitStore, 2, expression);
}
function trackFallbackParamsAccessed(workUnitStore, expression) {
    trackRuntimeDataAccessed(workUnitStore, 3, expression);
}
function trackRuntimeDataAccessed(workUnitStore, dataKind, expression) {
    switch(workUnitStore.type){
        case 'prerender':
            {
                const { prerenderDataTracking, stagedRendering, controller } = workUnitStore;
                if (!prerenderDataTracking || !stagedRendering || controller.signal.aborted) {
                    return;
                }
                const { currentStage } = stagedRendering;
                // A static prerender only runs in the static stages. The
                // validation-only stages, like `PrefetchStatic_prefetchApi`, aren't
                // used here.
                let currentPrerenderStage;
                switch(currentStage){
                    case _stagedrendering.RenderStage.ShellStatic:
                    case _stagedrendering.RenderStage.PrefetchStatic:
                    case _stagedrendering.RenderStage.NavigationStatic:
                        currentPrerenderStage = currentStage;
                        break;
                    case _stagedrendering.RenderStage.Before:
                    case _stagedrendering.RenderStage.PrefetchStatic_prefetchApi:
                    case _stagedrendering.RenderStage.ShellRuntime:
                    case _stagedrendering.RenderStage.PrefetchRuntime_prefetchApi:
                    case _stagedrendering.RenderStage.PrefetchRuntime:
                    case _stagedrendering.RenderStage.NavigationRuntime:
                    case _stagedrendering.RenderStage.Dynamic:
                    case _stagedrendering.RenderStage.Abandoned:
                        console.error(new _invarianterror.InvariantError(`Unexpected trackRuntimeDataAccessed in the ${_stagedrendering.RenderStage[currentStage]} stage.`));
                        return;
                }
                const ensureStaticLevel = workUnitStore.ensureStaticLevel ?? _ensurestatic.EnsureStaticLevel.None;
                // NOTE: In general, we keep hints in sync with `needsRuntimeRequest`, but they
                // don't have to always match. The client re-uses hints for the entire route,
                // while `needsRuntimeRequest` can vary across individual prerendered param values
                // (e.g. if cookies are accessed depending on a param value).
                // Hints can also become outdated if a route only starts using runtime data
                // after a revalidation, so we have to expect this and be resilient to it.
                // Also see the upgradeable fallback params case below, which deliberately
                // puts them out of sync.
                switch(dataKind){
                    case 1:
                        {
                            // Potentially deopt all of shell/prefetch/navigation,
                            // because if the shell accessed runtime data, so does the prefetch and the navigation.
                            // However, if we're already past the a stage, then it is not affected.
                            // (which makes e.g. `await prefetch(); await cookies()` only affect the prefetch,
                            //  and `await navigation(); await cookies();` only affect the navigation)
                            const firstAffectedStage = getFirstPrerenderStageAffectedByRuntimeAccess(currentPrerenderStage, ensureStaticLevel);
                            if (firstAffectedStage !== null) {
                                logRuntimeDeopt == null ? void 0 : logRuntimeDeopt(expression, firstAffectedStage);
                                setRuntimeHintForAffectedStage(prerenderDataTracking, firstAffectedStage);
                                markRuntimeDataAccessWhenStageReached(prerenderDataTracking, stagedRendering, firstAffectedStage);
                            }
                            break;
                        }
                    case 3:
                        {
                            if (workUnitStore.isFallbackUpgradeable) {
                                // A fallback-param access is transient when the route is
                                // fallback-upgradeable (i.e. ISR later produces the concrete prerender a
                                // static prefetch would hit) so it does not indicate the need for a runtime
                                // request and thus does not affect the static hints.
                                //
                                // If `ensureStatic` doesn't disallow runtime prefetches, we still
                                // set `runtimeDataAccessed`, but keep the hints static. So if we
                                // serve the fallback, the client knows it needs more. It waits for
                                // the concrete prerender first, and only sends a runtime request
                                // if that still needs runtime data, or if it gives up waiting.
                                const firstAffectedStage = getFirstPrerenderStageAffectedByRuntimeAccess(// `params` are URL data, so they are not included in shells, and can only affect
                                // the prefetch/navigation stages.
                                clampStageToAtLeast(currentPrerenderStage, _stagedrendering.RenderStage.PrefetchStatic), ensureStaticLevel);
                                if (firstAffectedStage !== null) {
                                    logRuntimeUpgradeableFallback == null ? void 0 : logRuntimeUpgradeableFallback();
                                    // Deliberately not touching the prefetch hints
                                    markRuntimeDataAccessWhenStageReached(prerenderDataTracking, stagedRendering, firstAffectedStage);
                                }
                                break;
                            }
                        // not an upgradeable fallback param access, so we treat it as URL data.
                        // intentional fallthrough
                        }
                    case 2:
                        {
                            const firstAffectedStage = getFirstPrerenderStageAffectedByRuntimeAccess(// Only deopt prefetch/navigation, not the shell, which cannot access URL data anyway.
                            clampStageToAtLeast(currentPrerenderStage, _stagedrendering.RenderStage.PrefetchStatic), ensureStaticLevel);
                            if (firstAffectedStage !== null) {
                                logRuntimeDeopt == null ? void 0 : logRuntimeDeopt(expression, firstAffectedStage);
                                setRuntimeHintForAffectedStage(prerenderDataTracking, firstAffectedStage);
                                markRuntimeDataAccessWhenStageReached(prerenderDataTracking, stagedRendering, firstAffectedStage);
                            }
                            break;
                        }
                }
                break;
            }
        case 'prerender-client':
        case 'prerender-legacy':
        case 'prerender-runtime':
        case 'validation-client':
        case 'request':
        case 'cache':
        case 'private-cache':
        case 'unstable-cache':
        case 'build-time-generator':
            break;
        default:
            workUnitStore;
    }
}
/**
 * Returns the first stage that is affected by a runtime access
 * in `currentStage`, factoring in the route's `ensureStatic` config.
 * `null` indicates that no runtime requests can be used, so no stages
 * should be marked as needing a runtime request.
 * */ function getFirstPrerenderStageAffectedByRuntimeAccess(currentStage, ensureStaticLevel) {
    const firstPossibleAffectedStage = getFirstPrerenderStageWithRuntimeData(ensureStaticLevel);
    if (firstPossibleAffectedStage === null) {
        return null;
    }
    return clampStageToAtLeast(currentStage, firstPossibleAffectedStage);
}
/**
 * Returns the first stage that may use runtime requests based on
 * the route's `ensureStatic` config.
 * `null` indicates that no runtime requests can be used.
 * */ function getFirstPrerenderStageWithRuntimeData(ensureStaticLevel) {
    switch(ensureStaticLevel){
        case _ensurestatic.EnsureStaticLevel.None:
            return _stagedrendering.RenderStage.ShellStatic;
        case _ensurestatic.EnsureStaticLevel.Shell:
            return _stagedrendering.RenderStage.PrefetchStatic;
        case _ensurestatic.EnsureStaticLevel.Prefetch:
            return _stagedrendering.RenderStage.NavigationStatic;
        case _ensurestatic.EnsureStaticLevel.Navigation:
            return null;
    }
}
function clampStageToAtLeast(stage, minimumStage) {
    return stage < minimumStage ? minimumStage : stage;
}
function setRuntimeHintForAffectedStage(prerenderDataTracking, firstAffectedStage) {
    if (firstAffectedStage <= _stagedrendering.RenderStage.ShellStatic) {
        prerenderDataTracking.shouldAttemptStaticShell = false;
    }
    if (firstAffectedStage <= _stagedrendering.RenderStage.PrefetchStatic) {
        prerenderDataTracking.shouldAttemptStaticPrefetch = false;
    }
    if (firstAffectedStage <= _stagedrendering.RenderStage.NavigationStatic) {
        prerenderDataTracking.shouldAttemptStaticNavigation = false;
    }
}
/**
 * Tracks a runtime data access on the `runtimeDataAccessed` promise,
 * but with a delay until `targetStage`.
 *
 * When we encounter a URL data access like `await params`, we need to mark the
 * *prefetch* as needing runtime data, but the *shell* should remain unaffected
 * (because it cannot access params anyway).
 *
 * However, the shell and the prefetch share one `runtimeDataAccessed` promise,
 * and it needs to be accurately rewindable by the client
 * In other words, we need to make sure that it reads as `false` when rewound
 * to a shell, but as `true` in the final response (the prefetch).
 *
 * This means that if the `await params` is encountered during the shell stage, we
 * cannot resolve `runtimeDataAccessed` immediately.
 * Instead, we delay the resolution until the PrefetchStatic stage, so the promise
 * will remain unresolved when rewound to the shell stage (which reads as `false`).
 */ function markRuntimeDataAccessWhenStageReached(prerenderDataTracking, stageController, targetStage) {
    const { runtimeDataAccessed } = prerenderDataTracking;
    // NOTE: If we're already in or past the target stage, we can avoid allocating a closure,
    // because `onStage` would've executed the callback immediately anyway.
    if (stageController.currentStage >= targetStage) {
        runtimeDataAccessed.resolve(true);
    } else {
        stageController.onStage(targetStage, runtimeDataAccessed.resolve.bind(null, true));
    }
}
const logRuntimeDeopt = process.env.NEXT_PRIVATE_DEBUG_RUNTIME_DATA ? (expression, firstAffectedStage)=>{
    const { route } = _workasyncstorageexternal.workAsyncStorage.getStore();
    let stageDescription;
    switch(firstAffectedStage){
        case _stagedrendering.RenderStage.ShellStatic:
            stageDescription = 'shell';
            break;
        case _stagedrendering.RenderStage.PrefetchStatic:
            stageDescription = 'prefetch';
            break;
        case _stagedrendering.RenderStage.NavigationStatic:
            stageDescription = 'navigation';
            break;
    }
    console.log(`Route '${route}': deopting to a runtime ${stageDescription} because it used ${expression}`);
} : undefined;
const logRuntimeUpgradeableFallback = process.env.NEXT_PRIVATE_DEBUG_RUNTIME_DATA ? ()=>{
    const { route } = _workasyncstorageexternal.workAsyncStorage.getStore();
    console.log(`Route '${route}': marking upgradeable fallback as runtime prefetchable`);
} : undefined;
function trackIncompatibleShellContent(workUnitStore, reason) {
    const { stagedRendering } = workUnitStore;
    if (!stagedRendering) {
        return;
    }
    // TODO(app-shells): optimize this to only consider stages that are relevant for validation.
    // We should only track incompatible content when it can affect them.
    // For now, we simply exclude everything that happens in the dynamic stage.
    // (Note that we also need to account for cache misses that move things to a
    // different stage -- those should also preemptively set `hasIncompatibleShellContent`
    // because there's a chance that a render with warm caches would set it)
    const { currentStage } = stagedRendering;
    if (currentStage === _stagedrendering.RenderStage.Dynamic || currentStage === _stagedrendering.RenderStage.Abandoned) {
        return;
    }
    if (process.env.NEXT_PRIVATE_DEBUG_VALIDATION) {
        const workStore = _workasyncstorageexternal.workAsyncStorage.getStore();
        console.log(`Route ${workStore.route}: Incompatible shell content: ${reason}`);
    }
    workUnitStore.hasIncompatibleShellContent = true;
}
function makeClientHookHangingPromise(signal, error) {
    return makeHangingPromiseWithError(signal, error);
}
function makeHangingPromiseWithError(signal, error) {
    if (signal.aborted) {
        return Promise.reject(error);
    } else {
        const hangingPromise = new Promise((_, reject)=>{
            const boundRejection = reject.bind(null, error);
            let currentListeners = abortListenersBySignal.get(signal);
            if (currentListeners) {
                currentListeners.push(boundRejection);
            } else {
                const listeners = [
                    boundRejection
                ];
                abortListenersBySignal.set(signal, listeners);
                signal.addEventListener('abort', ()=>{
                    for(let i = 0; i < listeners.length; i++){
                        listeners[i]();
                    }
                }, {
                    once: true
                });
            }
        });
        // We are fine if no one actually awaits this promise. We shouldn't consider this an unhandled rejection so
        // we attach a noop catch handler here to suppress this warning. If you actually await somewhere or construct
        // your own promise out of it you'll need to ensure you handle the error when it rejects.
        hangingPromise.catch(ignoreReject);
        return hangingPromise;
    }
}
function ignoreReject() {}
function makePromiseFromTrigger(trigger, value) {
    const promise = trigger.then(()=>value);
    promise.catch(ignoreReject);
    return promise;
}
function makeDevtoolsIOAwarePromise(underlying, requestStore, stage) {
    if (requestStore.stagedRendering) {
        // We resolve each stage in a timeout, so React DevTools will pick this up as IO.
        return requestStore.stagedRendering.delayUntilStage(stage, undefined, underlying);
    }
    // in React DevTools if we resolve in a setTimeout we will observe
    // the promise resolution as something that can suspend a boundary or root.
    return new Promise((resolve)=>{
        // Must use setTimeout to be considered IO React DevTools. setImmediate will not work.
        setTimeout(()=>{
            resolve(underlying);
        }, 0);
    });
}
function trackPromiseUsed(promise, onUse) {
    // We can instrument `.then()/.catch()/.finally()` in one go by using a Promise subclass
    // that implements a custom `.then()`, because `catch` and `finally` delegate to it.
    //
    // Alternative implementation ideas that were tried and rejected:
    //
    // 1. Patching the methods directly via `promise.then = (..args) => { ... }`:
    //   doesn't work, because Node does not call the monkeypatched methods for native `await`:
    //   > Native Promise [...]: The promise is directly used and awaited natively, without calling `then()`.
    //   > https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await#description
    //
    // 2. Wrapping in a proxy that returns a custom `then/catch/finally`:
    //   breaks async stacks in React's IO tracking (stack becomes `Promise.then`)
    return TrackedPromise.from(promise, onUse);
}
class TrackedPromise extends Promise {
    #onUse;
    // We don't need derived promises to also be a TrackedPromise.
    // We only care about the first level of `.then()`.
    static get [Symbol.species]() {
        return Promise;
    }
    static from(promise, onUse) {
        // Whenever the promise we're tracking resolves/rejects, we should follow.
        const tracked = new TrackedPromise(promise.then.bind(promise));
        tracked.#onUse = onUse;
        // Hanging promises catch rejections when created. Tracked promises are generally derived
        // from promises that may hang & reject, so we need to do the same.
        // However, we have to bypass the tracking we do in `TrackedPromise.then`.
        // (we're using `then` directly, because `catch` ends up delegating `TrackedPromise.then`)
        Promise.prototype.then.call(tracked, undefined, ignoreReject);
        return tracked;
    }
    then(onFulfilled, onRejected) {
        const onUse = this.#onUse;
        if (onUse) {
            try {
                onUse();
            } catch (err) {
                // We don't want to break the method even if our tracking errored.
                console.error(err);
            }
        }
        return Promise.prototype.then.call(this, onFulfilled, onRejected);
    }
    constructor(...args){
        super(...args), this.#onUse = null;
    }
}
const RENDER_STAGES_BY_DATA_KIND = {
    sessionData: _stagedrendering.RenderStage.ShellRuntime,
    /**
   * Statically-prerenderable URL data, like static `params`.
   * It may need to be pushed to a runtime stage in a runtime prerender,
   * but it's semantically distinct from `runtimeUrlData` like `searchParams`,
   * which is always excluded from static prerenders.
   * */ staticUrlData: {
        /**
     * From that app's point of view, `prefetch()` is semantically the same as
     * `staticUrlData`, because it does not resolve in a shell but resolves in
     * a prefetch (even a static one).
     * We handle it separately to provide a specialized error in validation renders.
     */ prefetchApi: {
            static: _stagedrendering.RenderStage.PrefetchStatic_prefetchApi,
            runtime: _stagedrendering.RenderStage.PrefetchRuntime_prefetchApi
        },
        static: _stagedrendering.RenderStage.PrefetchStatic,
        runtime: _stagedrendering.RenderStage.PrefetchRuntime
    },
    /**
   * URL data that is never statically-prerenderable, like static `searchParams`.
   * */ runtimeUrlData: _stagedrendering.RenderStage.PrefetchRuntime
};
function applyOwnerStack(error) {
    if (process.env.NODE_ENV !== 'production') {
        var _getClientReact_captureOwnerStack, _getClientReact, _getServerReact_captureOwnerStack, _getServerReact;
        let ownerStack;
        const workUnitStore = _workunitasyncstorageexternal.workUnitAsyncStorage.getStore();
        // captureOwnerStack() returns the owner stack for the current React
        // rendering context. Inside a cache scope this only includes the inner
        // component tree. The outer owner stack (captured before entering the
        // cache boundary in use-cache-wrapper.ts) is stored on the cache store.
        // We concatenate both to get the full component tree.
        const innerOwnerStack = ((_getClientReact = (0, _runtimereactsexternal.getClientReact)()) == null ? void 0 : (_getClientReact_captureOwnerStack = _getClientReact.captureOwnerStack) == null ? void 0 : _getClientReact_captureOwnerStack.call(_getClientReact)) ?? ((_getServerReact = (0, _runtimereactsexternal.getServerReact)()) == null ? void 0 : (_getServerReact_captureOwnerStack = _getServerReact.captureOwnerStack) == null ? void 0 : _getServerReact_captureOwnerStack.call(_getServerReact));
        switch(workUnitStore == null ? void 0 : workUnitStore.type){
            case 'cache':
            case 'private-cache':
                ownerStack = (innerOwnerStack || '') + (workUnitStore.outerOwnerStack || '') || undefined;
                break;
            case 'unstable-cache':
            case 'request':
            case 'prerender':
            case 'prerender-legacy':
            case 'prerender-runtime':
            case 'prerender-client':
            case 'validation-client':
            case 'build-time-generator':
            case undefined:
                ownerStack = innerOwnerStack;
                break;
            default:
                workUnitStore;
        }
        if (ownerStack) {
            defineStackWithOwnerStack(error, ownerStack);
        }
    }
    return error;
}
/**
 * Appends `ownerStack` to `error.stack`, deferring the work until `stack` is
 * first read when the engine allows it.
 *
 * Many of the errors that `applyOwnerStack` is called on are created
 * speculatively (e.g. the `"use cache"` timeout error is created for every call
 * of a cached function) and are almost never read. Formatting the stack is the
 * expensive part, and V8 defers it until `stack` is read. Reading `error.stack`
 * eagerly here would defeat that. So we replace it with a getter that formats
 * the stack and appends the owner stack on first read.
 */ function defineStackWithOwnerStack(error, ownerStack) {
    const descriptor = Object.getOwnPropertyDescriptor(error, 'stack');
    const getNativeStack = descriptor == null ? void 0 : descriptor.get;
    // Since V8 12 (Node.js 22), `stack` is an own accessor property that formats
    // the captured frames on first read. Older engines define it as a data
    // property, and reading its descriptor has already formatted it, so there
    // is nothing to defer.
    if (!descriptor || !getNativeStack || !descriptor.configurable) {
        error.stack = appendOwnerStack(error, error.stack, ownerStack);
        return;
    }
    const defineStackValue = (value)=>{
        Object.defineProperty(error, 'stack', {
            value,
            writable: true,
            configurable: true,
            enumerable: descriptor.enumerable
        });
    };
    Object.defineProperty(error, 'stack', {
        configurable: true,
        enumerable: descriptor.enumerable,
        get () {
            const stack = appendOwnerStack(error, getNativeStack.call(error), ownerStack);
            defineStackValue(stack);
            return stack;
        },
        set: defineStackValue
    });
}
function appendOwnerStack(error, stack, ownerStack) {
    let frames = ownerStack;
    if (stack) {
        const ownFrames = [];
        for (const frame of stack.split('\n').slice(1)){
            if (frame.includes('react_stack_bottom_frame')) {
                break;
            }
            ownFrames.push(frame);
        }
        frames = '\n' + ownFrames.join('\n') + frames;
    }
    return error.name + ': ' + error.message + frames;
}

//# sourceMappingURL=dynamic-rendering-utils.js.map