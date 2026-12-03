"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    getPendingVersionInfo: null,
    getVersionInfo: null,
    matchNextPageBundleRequest: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    getPendingVersionInfo: function() {
        return getPendingVersionInfo;
    },
    getVersionInfo: function() {
        return getVersionInfo;
    },
    matchNextPageBundleRequest: function() {
        return matchNextPageBundleRequest;
    }
});
const _getregistry = require("../../lib/helpers/get-registry");
const _pathmatch = require("../../shared/lib/router/utils/path-match");
const _parseversioninfo = require("./parse-version-info");
const matchNextPageBundleRequest = (0, _pathmatch.getPathMatch)('/_next/static/chunks/pages/:path*.js(\\.map|)');
function getPendingVersionInfo() {
    return {
        installed: "16.5.0",
        staleness: 'unknown'
    };
}
async function getVersionInfo() {
    const installed = "16.5.0";
    try {
        let response;
        try {
            const registry = await (0, _getregistry.getRegistry)();
            response = await fetch(`${registry}-/package/next/dist-tags`);
        } catch  {
            return {
                installed,
                staleness: 'unknown'
            };
        }
        const contentType = response.headers.get('content-type');
        if (!response.ok || // only reject if content-type is explicitly not JSON, absent content-type is treated as valid registry response
        contentType !== null && !contentType.includes('application/json')) {
            return {
                installed,
                staleness: 'unknown'
            };
        }
        const { latest, canary } = await response.json();
        return (0, _parseversioninfo.parseVersionInfo)({
            installed,
            latest,
            canary
        });
    } catch (e) {
        console.error(e);
        return {
            installed,
            staleness: 'unknown'
        };
    }
}

//# sourceMappingURL=hot-reloader-shared-utils.js.map