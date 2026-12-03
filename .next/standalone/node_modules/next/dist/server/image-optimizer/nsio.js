// nsio (`@next/safe-image-optimization`) is an alternative to sharp, enabled by
// `experimental.imgOptSafeMode`.
//
// This module is imported by `transform.ts`, which runs in a child process, so
// keep its imports minimal. nsio itself is only required when it's used.
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "nsioOptimizeImage", {
    enumerable: true,
    get: function() {
        return nsioOptimizeImage;
    }
});
const _imagetype = require("./image-type");
const _imageoptimizerconstants = require("../../shared/lib/image-optimizer-constants");
let _pool;
function getPool(concurrency, logger) {
    if (!_pool) {
        try {
            const { Pool } = require('@next/safe-image-optimization');
            // `Pool` rejects `0`, but sharp treats it as "use the default", so match
            // that
            _pool = new Pool({
                concurrency: concurrency || undefined
            });
        } catch (error) {
            // The caller falls back to the unoptimized image without logging, so
            // warn here, or a misconfiguration (e.g. no worker binary for this
            // platform) would go unnoticed
            logger == null ? void 0 : logger.warnOnce(`Failed to initialize "@next/safe-image-optimization" for "experimental.imgOptSafeMode", images will not be optimized: ${error}`);
            throw error;
        }
    }
    return _pool;
}
async function nsioOptimizeImage({ buffer, contentType, quality, width, concurrency, maxInputPixels, timeoutInSeconds, mozjpeg = true, logger }) {
    if (!_imageoptimizerconstants.NSIO_OUTPUT_MIME_TYPES.includes(contentType)) {
        // The caller catches this error and falls back to the source (unoptimized)
        // image
        throw new Error(`Unsupported output content type for nsio image optimization: ${contentType}`);
    }
    const pipeline = getPool(concurrency, logger).prepare(buffer).allowInputFormats(_imageoptimizerconstants.NSIO_INPUT_FORMATS).timeoutMs(timeoutInSeconds * 1000).autoOrient().resize(width, null, {
        withoutEnlargement: true
    });
    if (maxInputPixels !== undefined) {
        pipeline.limitInputPixels(maxInputPixels);
    }
    if (contentType === _imagetype.WEBP) {
        pipeline.webp({
            quality
        });
    } else if (contentType === _imagetype.PNG) {
        // Unlike sharp, there's no palette quantization, so `quality` doesn't
        // apply to PNGs.
        pipeline.png();
    } else if (contentType === _imagetype.JPEG) {
        // Like sharp, mozjpeg output is progressive, and baseline otherwise.
        pipeline.jpeg({
            quality,
            mozjpeg
        });
    } else if (contentType === _imagetype.GIF) {
        pipeline.gif();
    } else {
        throw new Error('unreachable: contentType must be in NSIO_OUTPUT_MIME_TYPES');
    }
    return pipeline.toBuffer();
}

//# sourceMappingURL=nsio.js.map