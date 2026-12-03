"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    createJsonReporter: null,
    default: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    createJsonReporter: function() {
        return createJsonReporter;
    },
    default: function() {
        return _default;
    }
});
const _shared = require("../shared");
const _path = /*#__PURE__*/ _interop_require_default(require("path"));
const _rotatingfile = require("../../lib/rotating-file");
const _constants = require("../../shared/lib/constants");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
// The webpack/rspack profiling plugins open a span per module, so writing
// events individually would put a syscall in the middle of every module build.
const BUFFER_SIZE = 16 * 1024;
// Each flush is wrapped as a JSON array; the tail of the buffer is reserved
// for this and never used by event data.
const TERMINATOR = Buffer.from(']\n', 'utf8');
const MAX_UTF8_CHAR_BYTES = 4;
/**
 * An append-only newline-delimited JSON file.
 *
 * Closing is not part of the normal lifetime: `writeSync` hands the bytes to
 * the OS before it returns, so once flushed they survive `process.exit()` and
 * crashes that run no shutdown path. Only the unflushed tail is at risk, which
 * is why `flush()` is called wherever traces need to be on disk. `close()`
 * exists for callers that must then act on the file itself.
 */ class RotatingWriteStream {
    constructor(file, sizeLimit){
        this.file = file;
        this.buffer = Buffer.allocUnsafe(BUFFER_SIZE);
        this.buffered = 0;
        this.writer = new _rotatingfile.RotatingFile(file, sizeLimit);
    // TODO: opening in append mode in dev should seed the existing file size.
    }
    /**
   * Append one already-encoded event. Events are written as a single JSON
   * array per flush, which is the format readers expect (see
   * `parseTraceEvents` and the trace uploader).
   */ write(encodedEvent) {
        const capacity = this.buffer.length - TERMINATOR.length;
        if (this.tryWriteToBuffer(encodedEvent, capacity)) {
            return;
        }
        // Didn't fit. Start a fresh batch and try again.
        this.flush();
        if (this.tryWriteToBuffer(encodedEvent, capacity)) {
            return;
        }
        // Too large to ever fit in the buffer, so give it a batch of its own.
        this.writeToFile(Buffer.from(`[${encodedEvent}]\n`, 'utf8'));
    }
    /**
   * Append `[event` or `,event` to the buffer, returning false without
   * modifying it if the whole thing does not fit.
   */ tryWriteToBuffer(encodedEvent, capacity) {
        // `[` opens a new batch, `,` separates events within one.
        const prefix = this.buffered === 0 ? '[' : ',';
        const written = this.buffer.write(prefix + encodedEvent, this.buffered, capacity - this.buffered, 'utf8');
        // `Buffer.write` truncates silently, so the byte count is the only signal
        // that the event did not fit -- and because it stops at the last whole
        // character, a truncated write can still leave a few bytes unused. Only a
        // write that ends clear of that margin is known to be complete.
        if (this.buffered + written > capacity - MAX_UTF8_CHAR_BYTES) {
            return false;
        }
        this.buffered += written;
        return true;
    }
    flush() {
        if (this.buffered === 0) {
            return;
        }
        this.buffered += TERMINATOR.copy(this.buffer, this.buffered);
        const data = this.buffer.subarray(0, this.buffered);
        this.buffered = 0;
        this.writeToFile(data);
    }
    writeToFile(data) {
        try {
            if (this.writer.wouldExceed(data.length)) this.writer.rotate();
            // In dev, append across sessions. Each production build starts fresh.
            this.writer.write(data, _shared.traceGlobals.get('phase') === _constants.PHASE_DEVELOPMENT_SERVER ? 'a' : 'w');
        } catch (err) {
            // Tracing is diagnostic, so a failed write should not fail the build.
            // N.B. This is incredibly rare and a torn write means the data may be corrupted on disk.
            console.log(err);
        }
    }
    /**
   * Flush and release the descriptor. Only needed when something else has to
   * act on the file (Windows cannot remove a file that is still open), which
   * in practice means tests -- the normal lifetime of the process is the
   * lifetime of the trace.
   */ close() {
        this.flush();
        this.writer.close();
    }
}
function createJsonReporter(options) {
    let writeStream;
    function report(event) {
        if (options.filter && !options.filter(event)) {
            return;
        }
        const distDir = _shared.traceGlobals.get('distDir');
        const phase = _shared.traceGlobals.get('phase');
        if (!distDir || !phase) {
            return;
        }
        const file = _path.default.join(distDir, options.filename);
        // `distDir` can change within a process (most visibly between tests), so
        // a stream opened against a previous one must not keep receiving events.
        if (writeStream && writeStream.file !== file) {
            writeStream.close();
            writeStream = undefined;
        }
        if (!writeStream) {
            // Constructing the stream touches no filesystem state -- the directory
            // and file are created lazily on the first write.
            const limit = typeof options.sizeLimit === 'function' ? options.sizeLimit(phase) : options.sizeLimit;
            writeStream = new RotatingWriteStream(file, limit);
        }
        writeStream.write(JSON.stringify({
            ...event,
            traceId: _shared.traceId
        }));
    }
    return {
        flushAll: ()=>writeStream == null ? void 0 : writeStream.flush(),
        close: ()=>{
            writeStream == null ? void 0 : writeStream.close();
            writeStream = undefined;
        },
        report
    };
}
const _default = createJsonReporter({
    filename: 'trace',
    sizeLimit: (phase)=>// Development is limited to 50MB, production is unlimited
        phase === _constants.PHASE_DEVELOPMENT_SERVER ? 52428800 : Infinity
});

//# sourceMappingURL=to-json.js.map