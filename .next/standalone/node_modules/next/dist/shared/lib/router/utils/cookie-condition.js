"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "getCookieConditionDuplicatePattern", {
    enumerable: true,
    get: function() {
        return getCookieConditionDuplicatePattern;
    }
});
const _escaperegexp = require("../../escape-regexp");
function getCookieConditionDuplicatePattern(name) {
    const cookie = `\\s*${(0, _escaperegexp.escapeStringRegexp)(name)}\\s*(?:=[^;]*)?`;
    return `(?:[^;]*;)*${cookie}(?:;[^;]*)*;${cookie}(?:;[^;]*)*`;
}

//# sourceMappingURL=cookie-condition.js.map