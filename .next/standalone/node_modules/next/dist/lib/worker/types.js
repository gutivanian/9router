// ---------------------------------------------------------------------------
// Message type constants for parent ↔ child IPC communication.
//
// Child messages (parent → child):
//   INITIALIZE  Load the worker module and optionally call its setup() function.
//   CALL        Invoke an exported method in the worker module.
//   END         Gracefully shut down the worker process.
//
// Parent messages (child → parent):
//   OK           A CALL completed successfully — carries the return value.
//   CLIENT_ERROR A CALL threw an error — carries serialized error details.
//   SETUP_ERROR  The setup() function threw during initialization.
//   CUSTOM       An arbitrary message sent by the worker via process.send().
//   READY        The worker has finished loading its module and running setup().
// ---------------------------------------------------------------------------
/** Load the worker module and optionally call its setup() function */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    CHILD_MESSAGE_CALL: null,
    CHILD_MESSAGE_END: null,
    CHILD_MESSAGE_INITIALIZE: null,
    PARENT_MESSAGE_CLIENT_ERROR: null,
    PARENT_MESSAGE_CUSTOM: null,
    PARENT_MESSAGE_LOAD_ERROR: null,
    PARENT_MESSAGE_OK: null,
    PARENT_MESSAGE_READY: null,
    PARENT_MESSAGE_SETUP_ERROR: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    CHILD_MESSAGE_CALL: function() {
        return CHILD_MESSAGE_CALL;
    },
    CHILD_MESSAGE_END: function() {
        return CHILD_MESSAGE_END;
    },
    CHILD_MESSAGE_INITIALIZE: function() {
        return CHILD_MESSAGE_INITIALIZE;
    },
    PARENT_MESSAGE_CLIENT_ERROR: function() {
        return PARENT_MESSAGE_CLIENT_ERROR;
    },
    PARENT_MESSAGE_CUSTOM: function() {
        return PARENT_MESSAGE_CUSTOM;
    },
    PARENT_MESSAGE_LOAD_ERROR: function() {
        return PARENT_MESSAGE_LOAD_ERROR;
    },
    PARENT_MESSAGE_OK: function() {
        return PARENT_MESSAGE_OK;
    },
    PARENT_MESSAGE_READY: function() {
        return PARENT_MESSAGE_READY;
    },
    PARENT_MESSAGE_SETUP_ERROR: function() {
        return PARENT_MESSAGE_SETUP_ERROR;
    }
});
const CHILD_MESSAGE_INITIALIZE = 0;
const CHILD_MESSAGE_CALL = 1;
const CHILD_MESSAGE_END = 2;
const PARENT_MESSAGE_OK = 0;
const PARENT_MESSAGE_CLIENT_ERROR = 1;
const PARENT_MESSAGE_SETUP_ERROR = 2;
const PARENT_MESSAGE_CUSTOM = 3;
const PARENT_MESSAGE_READY = 4;
const PARENT_MESSAGE_LOAD_ERROR = 5;

//# sourceMappingURL=types.js.map