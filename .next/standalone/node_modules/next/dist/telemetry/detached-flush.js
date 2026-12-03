"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _fs = /*#__PURE__*/ _interop_require_default(require("fs"));
const _path = /*#__PURE__*/ _interop_require_default(require("path"));
const _storage = require("./storage");
const _getprojectdir = require("../lib/get-project-dir");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
// A detached process has no parent left to clean it up if work never settles.
// Leave normal exit (including draining debug output) to Node, but bound its lifetime.
setTimeout(()=>process.exit(0), 10 * 60 * 1000).unref();
(async ()=>{
    const [mode, inputDir, eventsFile, suppliedDistDir] = process.argv.slice(2);
    if (!inputDir || mode !== 'dev' || !eventsFile || !suppliedDistDir) {
        throw new Error(`Invalid flags should be run as node detached-flush dev <projectDir> <eventsFile> <distDir>`);
    }
    (0, _getprojectdir.getProjectDir)(inputDir);
    const distDir = _path.default.resolve(suppliedDistDir);
    const eventsPath = _path.default.join(distDir, 'cache', eventsFile);
    let events;
    try {
        events = JSON.parse(_fs.default.readFileSync(eventsPath, 'utf8'));
    } catch (err) {
        if (err.code === 'ENOENT') {
            // no events to process we can exit now
            process.exit(0);
        }
        throw err;
    }
    const telemetry = new _storage.Telemetry({
        distDir
    });
    await telemetry.record(events);
    await telemetry.flush();
    // finished flushing events clean-up
    _fs.default.unlinkSync(eventsPath);
// Don't call process.exit() here - let Node.js exit naturally after
// all pending work completes (e.g., setTimeout in debug telemetry)
})();

//# sourceMappingURL=detached-flush.js.map