"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    SWITCHYARD_CONNECTION_HEADER: null,
    SWITCHYARD_HEADER_OVERHEAD: null,
    restoreSwitchyardConnection: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    SWITCHYARD_CONNECTION_HEADER: function() {
        return SWITCHYARD_CONNECTION_HEADER;
    },
    SWITCHYARD_HEADER_OVERHEAD: function() {
        return SWITCHYARD_HEADER_OVERHEAD;
    },
    restoreSwitchyardConnection: function() {
        return restoreSwitchyardConnection;
    }
});
const _crypto = require("crypto");
const _net = require("net");
const SWITCHYARD_CONNECTION_HEADER = 'x-nextjs-switchyard-connection';
const SWITCHYARD_HEADER_OVERHEAD = 256;
function restoreSwitchyardConnection(req, token) {
    const peer = req.headers[SWITCHYARD_CONNECTION_HEADER];
    // Node can also call its private listener directly (e.g. server actions).
    if (peer === undefined) return true;
    delete req.headers[SWITCHYARD_CONNECTION_HEADER];
    for(let i = req.rawHeaders.length - 2; i >= 0; i -= 2){
        if (req.rawHeaders[i].toLowerCase() === SWITCHYARD_CONNECTION_HEADER) {
            req.rawHeaders.splice(i, 2);
        }
    }
    if (typeof peer !== 'string') return false;
    const metadata = Buffer.from(peer, 'latin1');
    if (metadata[token.length] !== 59 || !(0, _crypto.timingSafeEqual)(metadata.subarray(0, token.length), token)) {
        return false;
    }
    const address = peer.slice(token.length + 1);
    const colon = address.lastIndexOf(':');
    const remoteAddress = address.startsWith('[') ? address.slice(1, colon - 1) : address.slice(0, colon);
    const remotePort = Number(address.slice(colon + 1));
    const family = (0, _net.isIP)(remoteAddress);
    if (!family || !Number.isInteger(remotePort) || remotePort < 1 || remotePort > 65535) {
        return false;
    }
    const socket = req.socket;
    if (Object.hasOwn(socket, 'remoteAddress')) {
        // Switchyard keeps each upstream connection exclusive to one TCP peer.
        return socket.remoteAddress === remoteAddress && socket.remotePort === remotePort;
    }
    Object.defineProperties(socket, {
        remoteAddress: {
            value: remoteAddress
        },
        remotePort: {
            value: remotePort
        },
        remoteFamily: {
            value: family === 4 ? 'IPv4' : 'IPv6'
        }
    });
    return true;
}

//# sourceMappingURL=switchyard-connection.js.map