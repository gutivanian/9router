"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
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
    WorkerExitError: function() {
        return WorkerExitError;
    },
    WorkerPool: function() {
        return WorkerPool;
    }
});
const _child_process = require("child_process");
const _worker_threads = require("worker_threads");
const _stream = require("stream");
const _promises = require("stream/promises");
const _path = /*#__PURE__*/ _interop_require_default(require("path"));
const _types = require("./types");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
class WorkerExitError extends Error {
    constructor(code, signal, workerName){
        super(`${workerName ?? 'Worker'} exited with code: ${code} and signal: ${signal}`);
        this.name = 'WorkerExitError';
        this.code = code;
        this.signal = signal;
    }
}
/** Milliseconds to wait for a worker to exit gracefully before force-killing it */ const FORCE_EXIT_DELAY = 5000;
/**
 * Force-exit delay used while CPU profiling (`NEXT_CPU_PROF`) is enabled.
 * Workers write their profile while exiting (see `server/lib/cpu-profile.ts`),
 * and a large profile can take longer than FORCE_EXIT_DELAY to write.
 */ const CPU_PROFILE_FORCE_EXIT_DELAY = 60000;
/**
 * How many workers in a row may exit (or time out) before becoming ready
 * before the pool stops replacing them and rejects the calls waiting for
 * them (see `_handleBootFailure`).
 */ const MAX_CONSECUTIVE_BOOT_FAILURES = 3;
/**
 * A worker abstraction that wraps `ChildProcess` and `NodeWorker`,
 * exposing a uniform interface for message passing, exit handling, and
 * lifecycle management. This avoids repeated `instanceof` checks
 * throughout the pool logic.
 */ class WorkerHandle {
    constructor(proc){
        if (proc instanceof _worker_threads.Worker) {
            this._thread = proc;
            this._process = null;
        } else {
            this._thread = null;
            this._process = proc;
        }
    }
    /** Send a message to the worker */ send(message) {
        if (this._thread) {
            this._thread.postMessage(message);
        } else {
            this._process.send(message, ()=>{});
        }
    }
    /** Listen for messages from the worker */ onMessage(callback) {
        const target = this._thread ?? this._process;
        target.on('message', callback);
    }
    /** Listen for exit events. worker_threads only emits a code; signal is null. */ onExit(callback) {
        if (this._thread) {
            this._thread.on('exit', (code)=>callback(code, null));
        } else {
            this._process.on('exit', callback);
        }
    }
    /** Wait for the worker to exit */ waitForExit() {
        return new Promise((resolve)=>{
            if (this._thread) {
                this._thread.once('exit', ()=>resolve());
            } else {
                this._process.once('exit', ()=>resolve());
            }
        });
    }
    /**
   * Listen for spawn/communication errors. Without this, errors like
   * "failed to fork" would surface as unhandled 'error' events.
   */ onError(callback) {
        const target = this._thread ?? this._process;
        target.on('error', callback);
    }
    /** Get a readable stream (stdout or stderr) from the worker */ getOutputStream(type) {
        if (this._thread) {
            return this._thread[type];
        }
        return this._process[type] ?? null;
    }
    /** Force-kill (SIGKILL for processes, terminate for threads) */ forceKill() {
        if (this._thread) {
            this._thread.terminate();
        } else {
            this._process.kill('SIGKILL');
        }
    }
}
class WorkerPool {
    /**
   * Create a new pool. No workers are spawned until the first `dispatch()` call.
   * Validates options and applies defaults for optional fields.
   */ constructor(options){
        /** All workers currently alive (booting, running, or shutting down) */ this._allWorkers = new Set();
        /** Workers in RUNNING state with available concurrency slots */ this._availableWorkers = new Set();
        /** FIFO queue of tasks waiting for a worker with available capacity */ this._taskQueue = [];
        /** Monotonically increasing counter for correlating requests to responses */ this._nextRequestId = 1;
        /** Set to true once `shutdown()` or `shutdownNow()` is called; prevents new dispatches */ this._ending = false;
        /** Number of workers currently in the booting state */ this._bootingCount = 0;
        /**
   * Workers that exited or timed out before PARENT_MESSAGE_READY since the
   * last one that became ready. Bounds respawning when workers can't boot.
   */ this._consecutiveBootFailures = 0;
        /** Interval handle for periodic timeout checks (null when timeout is disabled) */ this._timeoutInterval = null;
        /**
   * `execArgv` for worker threads, once known to be accepted. `null` until the
   * first thread is created.
   */ this._threadExecArgv = null;
        this._options = {
            ...options,
            concurrencyPerWorker: options.concurrencyPerWorker ?? 1,
            enableWorkerThreads: options.enableWorkerThreads ?? false,
            sanitizeArgs: options.sanitizeArgs ?? true,
            maxBootingWorkers: options.maxBootingWorkers ?? Math.ceil(options.maxWorkers / 4)
        };
        if (this._options.maxBootingWorkers < 1) {
            throw new Error('maxBootingWorkers must be at least 1');
        }
        if (!_path.default.isAbsolute(this._options.workerPath)) {
            this._options.workerPath = require.resolve(this._options.workerPath);
        }
        this._stdout = new _stream.PassThrough();
        this._stderr = new _stream.PassThrough();
        // Each worker pipes into these streams, adding several listeners per
        // pipe (unpipe, error, close, finish). With many workers the default
        // limit of 10 is exceeded, triggering a spurious warning.
        this._stdout.setMaxListeners(this._options.maxWorkers + 5);
        this._stderr.setMaxListeners(this._options.maxWorkers + 5);
        // Start periodic timeout checks when timeout is configured
        if (this._options.timeout) {
            this._timeoutInterval = setInterval(()=>this._checkTimeouts(), Math.max(Math.floor(this._options.timeout / 2), 500));
            this._timeoutInterval.unref();
        }
    }
    // ---------------------------------------------------------------------------
    // Public API
    // ---------------------------------------------------------------------------
    /**
   * Dispatch a method call to a worker.
   *
   * Workers are spawned lazily: the first dispatch creates the first worker,
   * subsequent dispatches reuse existing workers or spawn new ones up to
   * `maxWorkers`. When every worker is at its `concurrencyPerWorker` limit
   * the task is placed in a FIFO queue and drained as workers complete calls.
   */ dispatch(method, args) {
        if (this._ending) {
            return Promise.resolve().then(()=>{
                throw new Error('Worker pool is ending, no more calls can be made');
            });
        }
        return new Promise((resolve, reject)=>{
            // Try to find a ready worker with available concurrency slots
            const worker = this._findAvailableWorker();
            if (worker) {
                this._sendCall(worker, method, args, resolve, reject);
                return;
            }
            // If we can spawn more workers and haven't hit the booting limit,
            // start one but enqueue the task — the worker may take a while to
            // spawn and another worker could become ready first.
            if (this._canSpawnWorker()) {
                try {
                    this._spawnWorker();
                } catch (err) {
                    // The worker can't be created (e.g. a worker thread rejected its
                    // flags). Queue the task only if an existing worker can run it.
                    if (this._allWorkers.size === 0) {
                        reject(err);
                        return;
                    }
                }
            }
            // Queue the task; it will be dispatched when a worker becomes ready
            // or finishes a previous call.
            this._taskQueue.push({
                method,
                args,
                resolve,
                reject
            });
        });
    }
    /** Returns the merged stdout stream from all worker processes */ getStdout() {
        return this._stdout;
    }
    /** Returns the merged stderr stream from all worker processes */ getStderr() {
        return this._stderr;
    }
    /** Returns the number of currently alive workers (including booting ones) */ getWorkerCount() {
        return this._allWorkers.size;
    }
    /**
   * Gracefully shut down all workers.
   *
   * Sends CHILD_MESSAGE_END to each worker, waits for exit (with a
   * FORCE_EXIT_DELAY safety timeout, or CPU_PROFILE_FORCE_EXIT_DELAY while
   * CPU profiling), waits for the worker's stdout/stderr to be fully
   * forwarded (bounded by the same delay), and rejects any queued or
   * in-flight requests that haven't completed.
   */ async shutdown() {
        this._ending = true;
        this._clearTimeoutInterval();
        const forceExitDelay = process.env.NEXT_CPU_PROF ? CPU_PROFILE_FORCE_EXIT_DELAY : FORCE_EXIT_DELAY;
        // Reject queued tasks that will never be dispatched
        for (const task of this._taskQueue){
            task.reject(new Error('Worker pool ended before task could be processed'));
        }
        this._taskQueue = [];
        const results = await Promise.all([
            ...this._allWorkers
        ].map(async (worker)=>{
            worker.state = 2;
            // Send END message to trigger teardown in the child
            worker.handle.send([
                _types.CHILD_MESSAGE_END
            ]);
            // Wait for exit with timeout — if the child doesn't exit within
            // forceExitDelay we force-kill it
            let forceExited = false;
            const exitPromise = worker.handle.waitForExit();
            const timeout = setTimeout(()=>{
                worker.handle.forceKill();
                forceExited = true;
            }, forceExitDelay);
            await exitPromise;
            clearTimeout(timeout);
            // 'exit' can fire before the worker's last stdout/stderr chunks are
            // read, so wait for its streams to end before ending the merged ones.
            await this._drainOutput(worker, forceExitDelay);
            return forceExited;
        }));
        this._allWorkers.clear();
        this._availableWorkers.clear();
        this._stdout.end();
        this._stderr.end();
        return {
            forceExited: results.some(Boolean)
        };
    }
    /**
   * Wait until an exited worker's stdout/stderr have ended, so all of their
   * output is forwarded to the merged pool streams. Gives up after
   * `timeoutMs`, e.g. when a grandchild process inherited the pipe and keeps
   * it open; the streams are then detached (later output is discarded instead
   * of being written to the ended pool streams) and unref'd, so the open pipe
   * doesn't keep the parent process alive.
   */ async _drainOutput(worker, timeoutMs) {
        const pipes = [];
        const stdout = worker.handle.getOutputStream('stdout');
        const stderr = worker.handle.getOutputStream('stderr');
        if (stdout) pipes.push([
            stdout,
            this._stdout
        ]);
        if (stderr) pipes.push([
            stderr,
            this._stderr
        ]);
        if (pipes.length === 0) return;
        let timer;
        const abort = new AbortController();
        const timedOut = await Promise.race([
            Promise.all(pipes.map(([source])=>// A destroyed or errored stream counts as done.
                (0, _promises.finished)(source, {
                    writable: false,
                    signal: abort.signal
                }).catch(()=>{}))).then(()=>false),
            new Promise((resolve)=>{
                timer = setTimeout(()=>resolve(true), timeoutMs);
            })
        ]);
        clearTimeout(timer);
        // Remove the remaining finished() listeners.
        abort.abort();
        if (timedOut) {
            for (const [source, target] of pipes){
                source.unpipe(target);
                // Keep reading so whoever still holds the pipe doesn't block on it,
                // but don't let the open pipe keep the parent process alive.
                source.resume();
                source.unref == null ? void 0 : source.unref.call(source);
            }
        }
    }
    /**
   * Force-kill all workers immediately.
   * All in-flight requests and queued tasks are rejected.
   */ shutdownNow() {
        this._ending = true;
        this._clearTimeoutInterval();
        for (const task of this._taskQueue){
            task.reject(new Error('Worker pool closed'));
        }
        this._taskQueue = [];
        for (const worker of this._allWorkers){
            worker.state = 2;
            this._rejectActiveRequests(worker, new Error('Worker pool closed'));
            worker.handle.forceKill();
        }
        this._allWorkers.clear();
        this._availableWorkers.clear();
        this._stdout.end();
        this._stderr.end();
    }
    // ---------------------------------------------------------------------------
    // Internal: worker lifecycle
    // ---------------------------------------------------------------------------
    /** Pick a RUNNING worker with available concurrency slots (O(1) from set) */ _findAvailableWorker() {
        const first = this._availableWorkers.values().next();
        return first.done ? null : first.value;
    }
    /**
   * Create a worker thread. Threads reject V8 and per-process flags in an
   * explicit `execArgv` (ERR_WORKER_INVALID_EXEC_ARGV), although they accept
   * them when inheriting the parent's flags (`execArgv: undefined`). When all
   * rejected flags are inherited from the parent (`inheritedExecArgv`), they
   * already apply to the whole process, so they're dropped and the thread is
   * created once more. Anything else (a rejected flag the caller requested,
   * an unrecognized error message, or a rejected retry) is thrown: falling
   * back to inheriting would silently drop requested flags and bring back
   * debugger flags.
   */ _createThread(threadChildPath) {
        const { forkOptions } = this._options;
        let execArgv = this._threadExecArgv;
        if (execArgv === null) {
            execArgv = forkOptions == null ? void 0 : forkOptions.execArgv;
            const inherited = this._options.inheritedExecArgv ?? [];
            if (execArgv && execArgv.length === inherited.length && execArgv.length === process.execArgv.length && execArgv.every((arg, i)=>arg === process.execArgv[i])) {
                // Nothing requested and nothing removed from the parent's flags:
                // inherit them, which can't fail execArgv validation.
                execArgv = undefined;
            }
        }
        try {
            return this._newThread(threadChildPath, execArgv);
        } catch (err) {
            const retryExecArgv = this._withoutRejectedInheritedFlags(execArgv, err);
            if (!retryExecArgv) {
                throw err;
            }
            return this._newThread(threadChildPath, retryExecArgv);
        }
    }
    _newThread(threadChildPath, execArgv) {
        var _this__options_forkOptions;
        const worker = new _worker_threads.Worker(threadChildPath, {
            eval: false,
            stderr: true,
            stdout: true,
            env: (_this__options_forkOptions = this._options.forkOptions) == null ? void 0 : _this__options_forkOptions.env,
            execArgv
        });
        this._threadExecArgv = execArgv;
        return worker;
    }
    /**
   * If `err` rejects only flags in the inherited part of `execArgv`, returns
   * `execArgv` without them; otherwise `undefined`.
   */ _withoutRejectedInheritedFlags(execArgv, err) {
        var _this__options_inheritedExecArgv;
        if (!execArgv || (err == null ? void 0 : err.code) !== 'ERR_WORKER_INVALID_EXEC_ARGV') {
            return undefined;
        }
        const match = /invalid execArgv flags: (.*)$/.exec(err.message);
        if (!match) {
            return undefined;
        }
        const rejected = new Set(match[1].split(', '));
        const inheritedCount = ((_this__options_inheritedExecArgv = this._options.inheritedExecArgv) == null ? void 0 : _this__options_inheritedExecArgv.length) ?? 0;
        const inherited = execArgv.slice(0, inheritedCount);
        const requested = execArgv.slice(inheritedCount);
        if (requested.some((arg)=>rejected.has(arg)) || [
            ...rejected
        ].some((flag)=>!inherited.includes(flag))) {
            return undefined;
        }
        const kept = [];
        for(let i = 0; i < inherited.length; i++){
            if (!rejected.has(inherited[i])) {
                kept.push(inherited[i]);
            } else if (!inherited[i].includes('=') && i + 1 < inherited.length && !inherited[i + 1].startsWith('-')) {
                // `--flag value`: drop the value too.
                i++;
            }
        }
        return [
            ...kept,
            ...requested
        ];
    }
    /** Spawn a new worker process/thread and register it with the pool. */ _spawnWorker() {
        const { workerPath, enableWorkerThreads, forkOptions, setupArgs } = this._options;
        let proc;
        if (enableWorkerThreads) {
            const threadChildPath = _path.default.resolve(__dirname, 'worker-thread-child.js');
            proc = this._createThread(threadChildPath);
        } else {
            const processChildPath = _path.default.resolve(__dirname, 'worker-process-child.js');
            proc = (0, _child_process.fork)(processChildPath, [], {
                cwd: process.cwd(),
                env: {
                    ...process.env,
                    ...forkOptions == null ? void 0 : forkOptions.env
                },
                execArgv: (forkOptions == null ? void 0 : forkOptions.execArgv) ?? process.execArgv.filter((arg)=>!/^--(debug|inspect)/.test(arg)),
                silent: true
            });
        }
        const handle = new WorkerHandle(proc);
        const worker = {
            process: proc,
            handle,
            activeRequests: new Map(),
            state: 0,
            lastActivity: Date.now()
        };
        // Pipe stdout/stderr from the child into the pool-level streams
        const stdout = handle.getOutputStream('stdout');
        const stderr = handle.getOutputStream('stderr');
        if (stdout) {
            stdout.pipe(this._stdout, {
                end: false
            });
        }
        if (stderr) {
            stderr.pipe(this._stderr, {
                end: false
            });
        }
        // Handle IPC messages from child
        handle.onMessage((message)=>{
            this._handleMessage(worker, message);
        });
        // Handle unexpected exits (crashes, signals)
        handle.onExit((code, signal)=>{
            this._handleExit(worker, code, signal);
        });
        // Handle spawn/communication errors so they don't become unhandled
        // 'error' events. Common causes: ENOMEM, EMFILE, invalid execPath.
        handle.onError((error)=>{
            if (enableWorkerThreads) {
                // A worker thread emits 'error' for an uncaught exception (e.g. thrown
                // from a timer) and then exits, so it's a crash: the 'exit' handler
                // rejects its calls with WorkerExitError and replaces it, like for a
                // crashed child process. Unlike a child process, Node.js doesn't print
                // the exception for a thread, so print it like a crashing process
                // would (not once the pool is shutting it down, since the pool's
                // stderr may already have ended).
                if (worker.state !== 2) {
                    this._stderr.write(`${error instanceof Error && error.stack ? error.stack : String(error)}\n`);
                }
                return;
            }
            this._handleSpawnError(worker, error);
        });
        // Send INITIALIZE message so the child knows which module to load
        handle.send([
            _types.CHILD_MESSAGE_INITIALIZE,
            workerPath,
            setupArgs ?? []
        ]);
        this._allWorkers.add(worker);
        this._bootingCount++;
        return worker;
    }
    // ---------------------------------------------------------------------------
    // Internal: request dispatch
    // ---------------------------------------------------------------------------
    /** Assign a unique request ID, store the promise callbacks, and send a CALL message to the worker */ _sendCall(worker, method, args, resolve, reject) {
        const requestId = this._nextRequestId++;
        worker.activeRequests.set(requestId, {
            resolve,
            reject
        });
        this._reportActivity(worker);
        // If this worker is now at capacity, remove it from the available set
        if (worker.activeRequests.size >= this._options.concurrencyPerWorker) {
            this._availableWorkers.delete(worker);
        }
        // worker_threads uses structured clone which rejects non-serializable
        // values (e.g. functions). JSON round-trip strips them, matching the
        // child_process JSON serialization behaviour. Callers that need structured
        // clone semantics (e.g. SharedArrayBuffer) opt out via `sanitizeArgs`.
        // TODO: Remove once callers stop passing functions in args.
        try {
            const sanitizedArgs = this._options.enableWorkerThreads && this._options.sanitizeArgs ? JSON.parse(JSON.stringify(args)) : args;
            worker.handle.send([
                _types.CHILD_MESSAGE_CALL,
                requestId,
                method,
                sanitizedArgs
            ]);
        } catch (error) {
            // The args could not be serialized (e.g. circular data, BigInt, or a
            // DataCloneError from structured clone), so the call never reached the
            // worker. Release its concurrency slot and reject only this call; the
            // worker itself is still healthy. This runs synchronously inside queue
            // draining, so it must not throw.
            worker.activeRequests.delete(requestId);
            if (worker.state === 1 && worker.activeRequests.size < this._options.concurrencyPerWorker) {
                this._availableWorkers.add(worker);
            }
            reject(error);
        }
    }
    // ---------------------------------------------------------------------------
    // Internal: message handling
    // ---------------------------------------------------------------------------
    /** Route an incoming IPC message from a worker to the appropriate handler (OK, CLIENT_ERROR, SETUP_ERROR, CUSTOM, READY, LOAD_ERROR) */ _handleMessage(worker, message) {
        switch(message[0]){
            case _types.PARENT_MESSAGE_OK:
                {
                    this._reportActivity(worker);
                    const requestId = message[1];
                    const result = message[2];
                    const pending = worker.activeRequests.get(requestId);
                    if (pending) {
                        worker.activeRequests.delete(requestId);
                        this._markAvailableIfRunning(worker);
                        pending.resolve(result);
                        // Drain (not just dequeue one): a dequeued task whose args fail to
                        // serialize is rejected without occupying the freed slot, so the
                        // next queued task must still be offered to this worker.
                        this._drainQueue(worker);
                    }
                    break;
                }
            case _types.PARENT_MESSAGE_CLIENT_ERROR:
                {
                    this._reportActivity(worker);
                    const requestId = message[1];
                    const error = this._deserializeError(message);
                    const pending = worker.activeRequests.get(requestId);
                    if (pending) {
                        worker.activeRequests.delete(requestId);
                        this._markAvailableIfRunning(worker);
                        pending.reject(error);
                        this._drainQueue(worker);
                    }
                    break;
                }
            case _types.PARENT_MESSAGE_SETUP_ERROR:
                {
                    this._reportActivity(worker);
                    const error = new Error('Error when calling setup: ' + message[2]);
                    error.type = message[1];
                    error.stack = message[3];
                    // setup() threw, but require() already ran — main is set and the worker
                    // can still handle CALLs. Reject any active requests, then transition to
                    // RUNNING so queued tasks are dispatched to this (now available) worker.
                    this._rejectActiveRequests(worker, error);
                    if (worker.state === 0) {
                        worker.state = 1;
                        this._bootingCount--;
                        this._onWorkerReady(worker);
                    }
                    break;
                }
            case _types.PARENT_MESSAGE_CUSTOM:
                {
                    this._reportActivity(worker);
                    this._options.onCustomMessage == null ? void 0 : this._options.onCustomMessage.call(this._options, message[1]);
                    break;
                }
            case _types.PARENT_MESSAGE_READY:
                {
                    this._reportActivity(worker);
                    worker.state = 1;
                    this._bootingCount--;
                    this._consecutiveBootFailures = 0;
                    this._onWorkerReady(worker);
                    break;
                }
            case _types.PARENT_MESSAGE_LOAD_ERROR:
                {
                    this._handleLoadError(worker, message);
                    break;
                }
            default:
                break;
        }
    }
    /**
   * Reconstruct an Error from a CLIENT_ERROR message.
   * If the child sent errorProperties (extra fields like `code`), they are
   * copied onto the error instance. A thrown non-object value (e.g. a string)
   * is passed through as-is.
   */ _deserializeError(message) {
        const [, , errorName, errorMessage, errorStack, errorProperties] = message;
        if (errorProperties === null || typeof errorProperties !== 'object') {
            // e.g. `throw 'message'`: the child sends the value itself.
            return errorProperties;
        }
        // Use the named global constructor (e.g. TypeError, RangeError) when available
        const ErrorConstructor = typeof globalThis[errorName] === 'function' ? globalThis[errorName] : Error;
        const error = new ErrorConstructor(errorMessage);
        error.type = errorName;
        error.stack = errorStack;
        // Copy extra properties (e.g. `code`, `digest`) onto the error
        Object.assign(error, errorProperties);
        return error;
    }
    // ---------------------------------------------------------------------------
    // Internal: exit and error handling
    // ---------------------------------------------------------------------------
    /**
   * Handle a worker exit. During graceful shutdown, just reject lingering
   * requests. Otherwise, reject in-flight requests with WorkerExitError,
   * remove the worker, and drain queued tasks to remaining workers.
   */ _handleExit(worker, code, signal) {
        const wasBooting = worker.state === 0;
        if (wasBooting) {
            this._bootingCount--;
        }
        // During graceful shutdown, exit is expected — reject any lingering
        // in-flight requests that the child didn't respond to before exiting.
        if (worker.state === 2) {
            this._rejectActiveRequests(worker, new Error('Worker exited during shutdown'));
            return;
        }
        // Notify the caller about the unexpected exit
        this._options.onWorkerExit == null ? void 0 : this._options.onWorkerExit.call(this._options, code, signal);
        // Reject all in-flight requests and remove from pool
        const error = new WorkerExitError(code, signal);
        this._rejectActiveRequests(worker, error);
        this._allWorkers.delete(worker);
        this._availableWorkers.delete(worker);
        if (wasBooting) {
            this._handleBootFailure(error);
        } else if (!this._ending) {
            // Tasks are only queued while no worker is available, so queued tasks
            // need a new worker.
            this._spawnForQueuedTasks();
        }
    }
    /**
   * A worker exited or timed out before PARENT_MESSAGE_READY. A booting
   * worker has no requests yet, so the calls waiting for it are still queued.
   * Replace it, up to MAX_CONSECUTIVE_BOOT_FAILURES times in a row. After
   * that, stop respawning: queued tasks wait for a worker that is still alive
   * (e.g. a healthy running one), or are rejected with `error` when none is
   * left, so the caller (e.g. Worker's `maxRetries`) can decide what to do.
   */ _handleBootFailure(error) {
        this._consecutiveBootFailures++;
        if (this._ending) {
            return;
        }
        if (this._consecutiveBootFailures < MAX_CONSECUTIVE_BOOT_FAILURES) {
            this._spawnForQueuedTasks();
            return;
        }
        if (this._allWorkers.size === 0) {
            // Give a later dispatch (e.g. a retry) a fresh budget.
            this._consecutiveBootFailures = 0;
            this._rejectQueueIfNoWorkers(error);
        }
    }
    /**
   * Handle a worker whose module failed to load (require() threw). Unlike a
   * setup() failure the worker can't serve any CALL, so reject its in-flight
   * requests with the load error, then remove and kill the worker. Queued
   * tasks are rejected too if no other worker is left to run them. Its exit
   * is expected: it isn't reported via onWorkerExit or respawned. A later
   * dispatch() spawns a fresh worker.
   */ _handleLoadError(worker, message) {
        const [, errorName, errorMessage, errorStack] = message;
        const error = new Error('Error when loading worker module: ' + errorMessage);
        error.type = errorName;
        error.stack = errorStack;
        if (worker.state === 0) {
            this._bootingCount--;
        }
        // SHUTTING_DOWN makes _handleExit treat the upcoming exit as expected
        worker.state = 2;
        this._allWorkers.delete(worker);
        this._availableWorkers.delete(worker);
        this._rejectActiveRequests(worker, error);
        this._rejectQueueIfNoWorkers(error);
        worker.handle.forceKill();
    }
    /**
   * Handle errors on the child process itself (e.g. ENOMEM, EMFILE, failed
   * to spawn). These are distinct from errors thrown by worker code.
   * Rejects in-flight requests, then removes and kills the worker. Its exit
   * is expected: it isn't reported via onWorkerExit or respawned, since the
   * error likely indicates a system-level problem that would affect new
   * workers too. Queued tasks are rejected if no other worker is left to run
   * them.
   */ _handleSpawnError(worker, error) {
        if (worker.state === 2) {
            return;
        }
        this._rejectActiveRequests(worker, error);
        // Remove the failed worker from the pool and fix the booting count so
        // _canSpawnWorker() doesn't permanently see a phantom worker.
        if (worker.state === 0) {
            this._bootingCount--;
        }
        // SHUTTING_DOWN makes _handleExit treat a following exit as expected, so
        // it doesn't decrement _bootingCount again or call onWorkerExit.
        worker.state = 2;
        this._allWorkers.delete(worker);
        this._availableWorkers.delete(worker);
        this._rejectQueueIfNoWorkers(error);
        worker.handle.forceKill();
    }
    /** Reject all queued tasks with `error` when no worker is left to run them */ _rejectQueueIfNoWorkers(error) {
        if (this._allWorkers.size > 0) {
            return;
        }
        for (const task of this._taskQueue){
            task.reject(error);
        }
        this._taskQueue = [];
    }
    // ---------------------------------------------------------------------------
    // Internal: task queue
    // ---------------------------------------------------------------------------
    /** Drain as many queued tasks as a single worker can accept */ _drainQueue(worker) {
        while(this._taskQueue.length > 0 && worker.state === 1 && worker.activeRequests.size < this._options.concurrencyPerWorker){
            const task = this._taskQueue.shift();
            this._sendCall(worker, task.method, task.args, task.resolve, task.reject);
        }
    }
    // ---------------------------------------------------------------------------
    // Internal: booting management
    // ---------------------------------------------------------------------------
    /** Whether the pool has capacity to spawn another worker (under both maxWorkers and maxBootingWorkers limits) */ _canSpawnWorker() {
        return this._allWorkers.size < this._options.maxWorkers && this._bootingCount < this._options.maxBootingWorkers;
    }
    /**
   * Called when a worker transitions from booting to ready.
   * Adds it to the available set, drains queued tasks into it, then spawns
   * additional workers for remaining queued tasks (now that a booting slot freed up).
   */ _onWorkerReady(worker) {
        this._availableWorkers.add(worker);
        this._drainQueue(worker);
        this._spawnForQueuedTasks();
    }
    /**
   * Spawn new workers for queued tasks, respecting both maxWorkers and
   * maxBootingWorkers limits. Workers start in booting state; queued tasks
   * will be dispatched to them once they send PARENT_MESSAGE_READY.
   */ _spawnForQueuedTasks() {
        while(this._taskQueue.length > 0 && !this._ending && this._canSpawnWorker()){
            try {
                this._spawnWorker();
            } catch (err) {
                // The worker can't be created (e.g. a worker thread rejected its
                // flags), and retrying would fail the same way.
                if (this._allWorkers.size === 0) {
                    for (const task of this._taskQueue.splice(0)){
                        task.reject(err);
                    }
                }
                return;
            }
        }
    }
    // ---------------------------------------------------------------------------
    // Internal: timeout handling
    // ---------------------------------------------------------------------------
    /** Update a worker's activity timestamp and notify the caller */ _reportActivity(worker) {
        worker.lastActivity = Date.now();
        this._options.onActivity == null ? void 0 : this._options.onActivity.call(this._options);
    }
    /**
   * Periodic check for workers that have timed out. A RUNNING worker is
   * considered timed out when it has in-flight requests and hasn't reported
   * activity within the configured timeout window. A BOOTING worker is
   * considered timed out when it hasn't sent PARENT_MESSAGE_READY within
   * the same window (e.g. a hung setup()). Only the affected worker is
   * killed and replaced — other workers are unaffected.
   */ _checkTimeouts() {
        const { timeout } = this._options;
        if (!timeout || this._ending) return;
        const now = Date.now();
        for (const worker of this._allWorkers){
            if (now - worker.lastActivity < timeout) continue;
            if (worker.state === 1 && worker.activeRequests.size > 0) {
                this._handleWorkerTimeout(worker);
            } else if (worker.state === 0) {
                this._handleWorkerTimeout(worker);
            }
        }
    }
    /**
   * Kill a single worker that has timed out. Rejects its in-flight requests,
   * removes it from the pool, and spawns replacements for any queued tasks.
   */ _handleWorkerTimeout(worker) {
        const wasBooting = worker.state === 0;
        if (wasBooting) {
            this._bootingCount--;
        }
        worker.state = 2;
        const error = new Error('Worker timed out');
        this._rejectActiveRequests(worker, error);
        this._availableWorkers.delete(worker);
        this._allWorkers.delete(worker);
        // Notify the caller about the timeout-induced kill
        this._options.onWorkerExit == null ? void 0 : this._options.onWorkerExit.call(this._options, null, 'SIGKILL');
        worker.handle.forceKill();
        if (wasBooting) {
            // A worker that hangs while booting (e.g. in setup()) likely hangs again.
            this._handleBootFailure(new WorkerExitError(null, 'SIGKILL'));
        } else {
            // Spawn replacement workers for any queued tasks
            this._spawnForQueuedTasks();
        }
    }
    /** Stop the timeout check interval */ _clearTimeoutInterval() {
        if (this._timeoutInterval) {
            clearInterval(this._timeoutInterval);
            this._timeoutInterval = null;
        }
    }
    // ---------------------------------------------------------------------------
    // Internal: helpers
    // ---------------------------------------------------------------------------
    /** Add a worker to the available set if it is RUNNING and has capacity */ _markAvailableIfRunning(worker) {
        if (worker.state === 1 && worker.activeRequests.size < this._options.concurrencyPerWorker) {
            this._availableWorkers.add(worker);
        }
    }
    /** Reject all in-flight requests on a worker and clear the map */ _rejectActiveRequests(worker, error) {
        for (const [, pending] of worker.activeRequests){
            pending.reject(error);
        }
        worker.activeRequests.clear();
    }
}

//# sourceMappingURL=worker-pool.js.map