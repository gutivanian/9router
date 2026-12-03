"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    deepFreeze: null,
    deepFreezePlainValues: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    deepFreeze: function() {
        return deepFreeze;
    },
    deepFreezePlainValues: function() {
        return deepFreezePlainValues;
    }
});
const _isplainobject = require("./is-plain-object");
function deepFreeze(obj) {
    return freezeRecursively(obj, freezeAnyObject);
}
function deepFreezePlainValues(obj) {
    return freezeRecursively(obj, isPlainObjectOrArray);
}
function freezeAnyObject() {
    return true;
}
function isPlainObjectOrArray(obj) {
    return Array.isArray(obj) || (0, _isplainobject.isPlainObject)(obj);
}
/**
 * Freezes `obj` and everything it references, skipping any object for which
 * `shouldFreeze` returns false, together with everything it references.
 */ function freezeRecursively(obj, shouldFreeze) {
    // If the object is already frozen, there's no need to freeze it again.
    if (Object.isFrozen(obj) || !shouldFreeze(obj)) return obj;
    // For arrays, freeze each element; for other objects, each property value.
    for (const value of Array.isArray(obj) ? obj : Object.values(obj)){
        if (!value || typeof value !== 'object') continue;
        freezeRecursively(value, shouldFreeze);
    }
    return Object.freeze(obj);
}

//# sourceMappingURL=deep-freeze.js.map