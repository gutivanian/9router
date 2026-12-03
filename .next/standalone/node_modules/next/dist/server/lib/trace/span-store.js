"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    captureLocalSpanRecorder: null,
    isLocalSpanRecordingEnabled: null,
    isLocalSpanSinkActive: null,
    isRequestInsightsEnabled: null,
    recordSpan: null,
    recordSpans: null,
    runWithLocalSpanSink: null,
    setLocalSpanExporter: null,
    setSpanRecorderForTest: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    captureLocalSpanRecorder: function() {
        return captureLocalSpanRecorder;
    },
    isLocalSpanRecordingEnabled: function() {
        return isLocalSpanRecordingEnabled;
    },
    isLocalSpanSinkActive: function() {
        return isLocalSpanSinkActive;
    },
    isRequestInsightsEnabled: function() {
        return isRequestInsightsEnabled;
    },
    recordSpan: function() {
        return recordSpan;
    },
    recordSpans: function() {
        return recordSpans;
    },
    runWithLocalSpanSink: function() {
        return runWithLocalSpanSink;
    },
    setLocalSpanExporter: function() {
        return setLocalSpanExporter;
    },
    setSpanRecorderForTest: function() {
        return setSpanRecorderForTest;
    }
});
const _asynclocalstorage = require("../../app-render/async-local-storage");
let spanRecorderForTest;
let localSpanExporter;
function setLocalSpanExporter(exporter) {
    localSpanExporter = exporter;
}
function getLocalSpanSinkStorage() {
    return (0, _asynclocalstorage.getOrCreateGlobalAsyncLocalStorage)('local-span-sink');
}
function runWithLocalSpanSink(sink, fn) {
    return getLocalSpanSinkStorage().run(sink, fn);
}
function isLocalSpanSinkActive() {
    return getLocalSpanSinkStorage().getStore() !== undefined;
}
function recordSpan(record) {
    if (!isLocalSpanRecordingEnabled()) {
        return;
    }
    const spanRecord = {
        timestamp: getCurrentTimestamp(),
        ...record
    };
    recordSpans([
        spanRecord
    ]);
}
function recordSpans(spans) {
    exportSpans(spans, getLocalSpanSinkStorage().getStore());
}
function captureLocalSpanRecorder() {
    const sink = getLocalSpanSinkStorage().getStore();
    return sink ? (spans)=>exportSpans(spans, sink) : exportSpans;
}
function exportSpans(spans, localSpanSink) {
    if (!process.env.__NEXT_DEV_SERVER || spans.length === 0) {
        return;
    }
    for (const span of spans){
        try {
            localSpanSink == null ? void 0 : localSpanSink(span);
        } catch  {
        // A scoped collector must not interrupt application work or later spans.
        }
        spanRecorderForTest == null ? void 0 : spanRecorderForTest(span);
    }
    if (!localSpanSink && (localSpanExporter == null ? void 0 : localSpanExporter.isEnabled())) {
        try {
            localSpanExporter.export(spans);
        } catch  {
        // Recording diagnostics must not interrupt application work.
        }
    }
}
function setSpanRecorderForTest(recorder) {
    spanRecorderForTest = recorder;
}
function isLocalSpanRecordingEnabled() {
    if (!process.env.__NEXT_DEV_SERVER) {
        return false;
    }
    return isLocalSpanSinkActive() || spanRecorderForTest !== undefined || ((localSpanExporter == null ? void 0 : localSpanExporter.isEnabled()) ?? false);
}
function isRequestInsightsEnabled() {
    if (!process.env.__NEXT_DEV_SERVER) {
        return false;
    }
    const value = process.env.__NEXT_REQUEST_INSIGHTS;
    return isEnabledEnvValue(value);
}
function isEnabledEnvValue(value) {
    return value === '1' || value === 'true' || value === true;
}
function getCurrentTimestamp() {
    return performance.timeOrigin + performance.now();
}

//# sourceMappingURL=span-store.js.map