/**
 * Worker-thread entry point for the worker pool.
 *
 * This file is loaded by `new Worker(...)` (worker_threads). It creates a
 * transport that uses `parentPort.postMessage()` / `parentPort.on('message')`
 * and delegates all protocol handling to `createMessageHandler` from the
 * shared module.
 */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _worker_threads = require("worker_threads");
const _workerchildcommon = require("./worker-child-common");
if (!_worker_threads.parentPort) {
    throw new Error('This file must be run as a worker thread');
}
const port = _worker_threads.parentPort;
const transport = {
    send (message) {
        // worker_threads uses the structured clone algorithm, which throws a
        // DataCloneError for a non-clonable value (e.g. a function). The shared
        // message handler turns that into an error for the affected call.
        port.postMessage(message);
    },
    disconnect () {
        port.removeListener('message', listener);
        // Like the child_process entry, exit explicitly: worker_threads stay
        // alive as long as the parentPort ref (or any other ref'd handle) is
        // active. Call process.exit() so the thread terminates and the parent's
        // waitForExit() resolves without needing the force-kill timeout.
        process.exit(0);
    }
};
const listener = (0, _workerchildcommon.createMessageHandler)(transport);
port.on('message', listener);

//# sourceMappingURL=worker-thread-child.js.map