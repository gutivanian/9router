"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _module = /*#__PURE__*/ _interop_require_wildcard(require("module"));
const _process = /*#__PURE__*/ _interop_require_wildcard(require("process"));
const _patcherrorinspect = require("../patch-error-inspect");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) {
        return obj;
    }
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") {
        return {
            default: obj
        };
    }
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) {
        return cache.get(obj);
    }
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) {
                Object.defineProperty(newObj, key, desc);
            } else {
                newObj[key] = obj[key];
            }
        }
    }
    newObj.default = obj;
    if (cache) {
        cache.set(obj, newObj);
    }
    return newObj;
}
var _process_env_NODE_OPTIONS;
const sourceMappingEnabled = // @ts-expect-error Node.js 22+ only
typeof _module.getSourceMapsSupport === 'function' ? _module.getSourceMapsSupport().enabled : ((_process_env_NODE_OPTIONS = _process.env.NODE_OPTIONS) == null ? void 0 : _process_env_NODE_OPTIONS.includes('--enable-source-maps')) || _process.execArgv.includes('--enable-source-maps');
if (sourceMappingEnabled) {
    (0, _patcherrorinspect.patchErrorInspectNodeJS)(globalThis.Error);
} else {
// leave Errors untouched if source maps are disabled.
// We're likely in a prod server where sourcemapping is done lazily when logs
// are inspected so ignore-listing would permanently hide these frames.
}

//# sourceMappingURL=error-inspect.js.map