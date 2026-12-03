// Keep this outside server/image-optimizer/: standalone tracing excludes that
// directory when the hosting platform handles image optimization, but
// config.ts and config-shared.ts always need these constants.
// This also runs in image optimizer child processes, so keep it free of imports.
/** The default for `experimental.imgOptTimeoutInSeconds`. */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    DEFAULT_IMG_OPT_TIMEOUT_IN_SECONDS: null,
    NSIO_INPUT_FORMATS: null,
    NSIO_OUTPUT_MIME_TYPES: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    DEFAULT_IMG_OPT_TIMEOUT_IN_SECONDS: function() {
        return DEFAULT_IMG_OPT_TIMEOUT_IN_SECONDS;
    },
    NSIO_INPUT_FORMATS: function() {
        return NSIO_INPUT_FORMATS;
    },
    NSIO_OUTPUT_MIME_TYPES: function() {
        return NSIO_OUTPUT_MIME_TYPES;
    }
});
const DEFAULT_IMG_OPT_TIMEOUT_IN_SECONDS = 7;
const NSIO_OUTPUT_MIME_TYPES = [
    'image/gif',
    'image/jpeg',
    'image/png',
    'image/webp'
];
const NSIO_INPUT_FORMATS = [
    'avif',
    'gif',
    'jpeg',
    'png',
    'tiff',
    'webp'
];

//# sourceMappingURL=image-optimizer-constants.js.map