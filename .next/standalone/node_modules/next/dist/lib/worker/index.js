"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    Worker: null,
    WorkerExitError: null,
    WorkerPool: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    Worker: function() {
        return Worker;
    },
    WorkerExitError: function() {
        return _workerpool.WorkerExitError;
    },
    WorkerPool: function() {
        return _workerpool.WorkerPool;
    }
});
const _stream = require("stream");
const _promises = require("stream/promises");
const _os = /*#__PURE__*/ _interop_require_default(require("os"));
const _utils = require("../../server/lib/utils");
const _workerpool = require("./worker-pool");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
/** Debugger flags (`--inspect*`, `--debug*`); workers never inherit them. */ const DEBUGGER_FLAG = /^--(debug|inspect)/;
/** Debugger flags that can take their value as a separate argument. */ const DEBUGGER_FLAG_WITH_VALUE = /^--(inspect[-_]port|debug[-_]port|inspect[-_]publish[-_]uid)$/;
const MAX_OLD_SPACE_SIZE_FLAG = /^--max[-_]old[-_]space[-_]size(=|$)/;
const NO_SOURCE_MAPS_FLAG = /^--no[-_]enable[-_]source[-_]maps$/;
/**
 * Remove flags from an argv array. A removed flag written as `--flag value`
 * (no `=`) also loses its value when `takesValue` says it has one. (V8 flags
 * such as `--max-old-space-size` only accept the `=` form.)
 */ function removeFlags(argv, shouldRemove, takesValue) {
    const result = [];
    for(let i = 0; i < argv.length; i++){
        const arg = argv[i];
        if (!shouldRemove(arg)) {
            result.push(arg);
        } else if (!arg.includes('=') && takesValue(arg) && i + 1 < argv.length && !argv[i + 1].startsWith('-')) {
            i++;
        }
    }
    return result;
}
/**
 * Build the environment and flags for workers, the way Node.js itself would
 * pass them on to a child, minus what must not be inherited:
 * - The parent's CLI flags (`process.execArgv`) stay CLI flags, so they keep
 *   precedence over NODE_OPTIONS and flags NODE_OPTIONS rejects (e.g.
 *   `--prof`) keep working.
 * - NODE_OPTIONS is the one the worker would inherit (`forkOptions.env`
 *   included).
 * - Debugger flags are removed from both, and re-added on another port for
 *   child processes when `debuggerPortOffset` is set.
 * - `isolatedMemory` removes `--max-old-space-size` from both.
 * - `enableSourceMaps` overrides an inherited `--no-enable-source-maps`.
 * - Propagates color support (mirroring picocolors' heuristic).
 *
 * `inheritedExecArgv` is the part of `execArgv` inherited from the parent; the
 * rest was requested by the options. WorkerPool uses it to decide which flags
 * rejected by a worker thread can be dropped (see `_createThread`).
 */ function buildWorkerEnv(options) {
    const { debuggerPortOffset, enableSourceMaps, isolatedMemory, enableWorkerThreads, forkOptions } = options;
    const env = {
        ...process.env,
        ...(forkOptions == null ? void 0 : forkOptions.env) || {},
        IS_NEXT_WORKER: 'true'
    };
    // `?? ''`: an explicit `NODE_OPTIONS: undefined` in forkOptions.env removes
    // the parent's value instead of falling back to it.
    const nodeOptions = (0, _utils.getParsedNodeOptionsWithoutInspect)(env.NODE_OPTIONS ?? '');
    // Also drop the other debugger options (`--inspect-port`, `--debug-port`,
    // `--inspect-publish-uid`, ...): a stale address must not outlive the one
    // re-attached below.
    for (const key of Object.keys(nodeOptions)){
        if (/^(debug|inspect)/.test(key)) {
            delete nodeOptions[key];
        }
    }
    const inheritedExecArgv = removeFlags(process.execArgv, (arg)=>DEBUGGER_FLAG.test(arg) || isolatedMemory === true && MAX_OLD_SPACE_SIZE_FLAG.test(arg) || // An inherited CLI flag would outrank the NODE_OPTIONS added below.
        enableSourceMaps === true && NO_SOURCE_MAPS_FLAG.test(arg), (arg)=>DEBUGGER_FLAG_WITH_VALUE.test(arg));
    // Worker threads can't have their own debugger port; they're debuggable
    // through the parent's inspector.
    if (debuggerPortOffset != null && !enableWorkerThreads) {
        const parentDebugger = (0, _utils.getEffectiveDebugOptions)();
        const nodeDebugType = parentDebugger.type;
        if (nodeDebugType && parentDebugger.address) {
            const debuggerAddress = parentDebugger.address;
            const address = {
                host: debuggerAddress.host,
                port: debuggerAddress.port === 0 ? 0 : // debuggerPortOffset separates different worker roles
                // (e.g. export-page = 0, so the first worker gets base + 1 + 0).
                debuggerAddress.port + 1 + debuggerPortOffset
            };
            nodeOptions[nodeDebugType] = (0, _utils.formatDebugAddress)(address);
            // Keep the parent's restriction on where the inspector URL is published.
            if (parentDebugger.publishUid !== undefined) {
                nodeOptions['inspect-publish-uid'] = parentDebugger.publishUid;
            }
        }
    }
    if (enableSourceMaps) {
        nodeOptions['enable-source-maps'] = true;
    }
    if (isolatedMemory === true) {
        delete nodeOptions['max-old-space-size'];
        delete nodeOptions['max_old_space_size'];
    }
    const formatted = (0, _utils.formatNodeOptions)(nodeOptions);
    env.NODE_OPTIONS = formatted.nodeOptions;
    const execArgv = [
        ...inheritedExecArgv,
        ...formatted.execArgv,
        ...(forkOptions == null ? void 0 : forkOptions.execArgv) ?? []
    ];
    return {
        env: withColorSupport(env),
        execArgv,
        inheritedExecArgv
    };
}
function withColorSupport(env) {
    // Propagate color support to workers.
    // Picocolors snapshots process.env/stdout.isTTY at module load time.
    // Since worker stdio is piped, the worker's own check would disable colors.
    // We re-evaluate the parent's conditions here to opt the worker into color
    // output, while still respecting explicit opt-outs like NO_COLOR.
    if (env.FORCE_COLOR === undefined) {
        var _process_stderr;
        const supportsColors = !env.NO_COLOR && !env.CI && env.TERM !== 'dumb' && (process.stdout.isTTY || ((_process_stderr = process.stderr) == null ? void 0 : _process_stderr.isTTY));
        if (supportsColors) {
            env.FORCE_COLOR = '1';
        }
    }
    return env;
}
class Worker {
    constructor(workerPath, options){
        /**
   * Tracks whether onActivityAbort has already fired since the last
   * setOnActivityAbort() call. Reset when the caller re-registers the callback
   * so that each new progress spinner gets exactly one abort notification.
   */ this._activityAborted = false;
        /**
   * Transforms forwarding the pool's stdout/stderr to the parent process.
   * `shutdown()` waits for them so all worker output has been written when
   * it resolves.
   */ this._outputForwarders = [];
        const { workerName, enableSourceMaps, timeout, onRestart, debuggerPortOffset, isolatedMemory, onActivity, onActivityAbort, exposedMethods, enableWorkerThreads, sanitizeArgs, maxWorkers: maxWorkersOption, maxRetries = 0, concurrencyPerWorker, forkOptions, maxBootingWorkers } = options;
        this._onActivity = onActivity;
        this._onActivityAbort = onActivityAbort;
        const { env: workerEnv, execArgv, inheritedExecArgv } = buildWorkerEnv({
            debuggerPortOffset,
            enableSourceMaps,
            isolatedMemory,
            enableWorkerThreads,
            forkOptions
        });
        // Register an exit handler to ensure workers are cleaned up.
        // We keep a reference so it can be removed when shutdown()/shutdownNow() is called.
        this._exitHandler = ()=>{
            this.shutdownNow();
        };
        process.on('exit', this._exitHandler);
        const onActivityAbortImpl = ()=>{
            if (!this._activityAborted) {
                this._activityAborted = true;
                this._onActivityAbort == null ? void 0 : this._onActivityAbort.call(this);
            }
        };
        const pool = new _workerpool.WorkerPool({
            workerPath,
            maxWorkers: maxWorkersOption ?? Math.max(_os.default.cpus().length - 1, 1),
            concurrencyPerWorker: concurrencyPerWorker ?? 1,
            enableWorkerThreads: enableWorkerThreads ?? false,
            sanitizeArgs,
            maxBootingWorkers,
            timeout,
            forkOptions: {
                env: workerEnv,
                execArgv
            },
            inheritedExecArgv,
            onCustomMessage: (data)=>{
                if (data && typeof data === 'object' && 'type' in data && data.type === 'activity') {
                    this._onActivity == null ? void 0 : this._onActivity.call(this);
                }
            }
        });
        this._pool = pool;
        // Pipe stdout/stderr through a Transform that aborts the activity
        // spinner on first output, then forwards data to the parent process.
        const createAbortTransform = ()=>new _stream.Transform({
                transform (chunk, _encoding, callback) {
                    onActivityAbortImpl();
                    callback(null, chunk);
                }
            });
        const stdoutForwarder = createAbortTransform();
        const stderrForwarder = createAbortTransform();
        pool.getStdout().pipe(stdoutForwarder).pipe(process.stdout);
        pool.getStderr().pipe(stderrForwarder).pipe(process.stderr);
        this._outputForwarders = [
            stdoutForwarder,
            stderrForwarder
        ];
        const dispatchWithRetry = async (method, args)=>{
            for(let attempt = 0;; attempt++){
                const currentPool = this._pool;
                if (!currentPool) {
                    throw new Error('Worker is shut down, no more calls can be done to it');
                }
                try {
                    return await currentPool.dispatch(method, args);
                } catch (error) {
                    if (error instanceof _workerpool.WorkerExitError) {
                        if (attempt < maxRetries) {
                            onRestart == null ? void 0 : onRestart(method, args, attempt);
                            continue;
                        }
                        // Re-throw with workerName for a user-friendly message
                        if (workerName) {
                            throw new _workerpool.WorkerExitError(error.code, error.signal, workerName);
                        }
                    }
                    throw error;
                }
            }
        };
        for (const method of exposedMethods){
            if (method.startsWith('_')) continue;
            this[method] = (...args)=>{
                return dispatchWithRetry(method, args);
            };
        }
    }
    setOnActivity(onActivity) {
        this._onActivity = onActivity;
    }
    setOnActivityAbort(onActivityAbort) {
        this._onActivityAbort = onActivityAbort;
        // Reset the guard so the new callback fires on the next stdout/stderr output.
        this._activityAborted = false;
    }
    /** Remove the `process.on('exit')` handler to prevent listener leaks */ _removeExitHandler() {
        if (this._exitHandler) {
            process.removeListener('exit', this._exitHandler);
            this._exitHandler = undefined;
        }
    }
    async shutdown() {
        const pool = this._pool;
        if (!pool) {
            throw new Error('Worker is ended, no more calls can be done to it');
        }
        this._pool = undefined;
        this._removeExitHandler();
        const forwarders = this._outputForwarders;
        this._outputForwarders = [];
        const result = await pool.shutdown();
        // The pool has ended its streams; wait until everything they carried
        // has been written to the parent's stdout/stderr, so the build doesn't
        // exit before printing the workers' last diagnostics.
        await Promise.all(forwarders.map((forwarder)=>(0, _promises.finished)(forwarder, {
                writable: false
            }).catch(()=>{})));
        return result;
    }
    /**
   * Quietly end the worker if it exists
   */ shutdownNow() {
        if (this._pool) {
            this._pool.shutdownNow();
            this._pool = undefined;
        }
        this._removeExitHandler();
    }
}

//# sourceMappingURL=index.js.map