"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    createAtomicManifestOutputFileSystem: null,
    isManifestFile: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    createAtomicManifestOutputFileSystem: function() {
        return createAtomicManifestOutputFileSystem;
    },
    isManifestFile: function() {
        return isManifestFile;
    }
});
const _path = /*#__PURE__*/ _interop_require_default(require("path"));
const _writeatomic = require("../../lib/fs/write-atomic");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const MANIFEST_FILE_RE = /manifest\.(?:js|json)$/i;
function isManifestFile(filePath) {
    return MANIFEST_FILE_RE.test(_path.default.basename(filePath));
}
function createAtomicManifestOutputFileSystem(fs) {
    const writeFile = fs.writeFile.bind(fs);
    const atomicWriteFile = (filePath, content, callback)=>{
        if (!isManifestFile(filePath)) {
            return writeFile(filePath, content, callback);
        }
        let error = null;
        try {
            (0, _writeatomic.writeFileAtomic)(filePath, content);
        } catch (err) {
            error = err;
        }
        // Call back asynchronously, like `fs.writeFile`, and outside the `try` so
        // an exception thrown by the callback doesn't call it a second time.
        process.nextTick(callback, error);
    };
    const wrapped = Object.create(fs);
    wrapped.writeFile = atomicWriteFile;
    return wrapped;
}

//# sourceMappingURL=atomic-manifest-output-fs.js.map