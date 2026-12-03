"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RotatingFile", {
    enumerable: true,
    get: function() {
        return RotatingFile;
    }
});
const _fs = /*#__PURE__*/ _interop_require_default(require("fs"));
const _path = /*#__PURE__*/ _interop_require_default(require("path"));
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
class RotatingFile {
    constructor(file, sizeLimit){
        this.file = file;
        this.sizeLimit = sizeLimit;
        this.// Callers recovering an existing file can seed this before writing.
        size = 0;
    }
    wouldExceed(bytes) {
        return this.size + bytes > this.sizeLimit;
    }
    /**
   * Open lazily: opening before dev-server cleanup would leave writes going to
   * an unlinked inode. The mode only applies when opening a new descriptor.
   */ open(mode = 'a') {
        if (this.fd === undefined) {
            _fs.default.mkdirSync(_path.default.dirname(this.file), {
                recursive: true
            });
            const flags = _fs.default.constants.O_WRONLY | _fs.default.constants.O_CREAT | _fs.default.constants.O_NOFOLLOW | (mode === 'a' ? _fs.default.constants.O_APPEND : _fs.default.constants.O_TRUNC);
            this.fd = _fs.default.openSync(this.file, flags);
        }
        return this.fd;
    }
    /** Discard the old contents when the size limit is reached. */ rotate() {
        this.close();
        this.open('w');
        this.size = 0;
    }
    write(data, mode = 'a') {
        let offset = 0;
        try {
            const fd = this.open(mode);
            // writeSync can write fewer than all the bytes.
            while(offset < data.length){
                offset += _fs.default.writeSync(fd, data, offset);
            }
        } finally{
            // Account for a partial write even if the caller handles an I/O error.
            this.size += offset;
        }
    }
    close() {
        if (this.fd === undefined) return;
        try {
            _fs.default.closeSync(this.fd);
        } catch  {
        // Nothing useful to do if the descriptor is already gone.
        }
        this.fd = undefined;
    }
}

//# sourceMappingURL=rotating-file.js.map