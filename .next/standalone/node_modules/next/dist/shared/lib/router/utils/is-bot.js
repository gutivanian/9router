"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    HTML_LIMITED_BOT_UA_RE: null,
    HTML_LIMITED_BOT_UA_RE_STRING: null,
    MAX_USER_AGENT_LENGTH: null,
    getBotType: null,
    isBot: null,
    isOversizedUserAgent: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    HTML_LIMITED_BOT_UA_RE: function() {
        return _htmlbots.HTML_LIMITED_BOT_UA_RE;
    },
    HTML_LIMITED_BOT_UA_RE_STRING: function() {
        return HTML_LIMITED_BOT_UA_RE_STRING;
    },
    MAX_USER_AGENT_LENGTH: function() {
        return MAX_USER_AGENT_LENGTH;
    },
    getBotType: function() {
        return getBotType;
    },
    isBot: function() {
        return isBot;
    },
    isOversizedUserAgent: function() {
        return isOversizedUserAgent;
    }
});
const _htmlbots = require("./html-bots");
// Bot crawler that will spin up a headless browser and execute JS.
// Only the main Googlebot search crawler executes JavaScript, not other Google crawlers.
// x-ref: https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers
// This regex specifically matches "Googlebot" but NOT "Mediapartners-Google", "AdsBot-Google", etc.
const HEADLESS_BROWSER_BOT_UA_RE = /Googlebot(?!-)|Googlebot$/i;
const HTML_LIMITED_BOT_UA_RE_STRING = _htmlbots.HTML_LIMITED_BOT_UA_RE.source;
const MAX_USER_AGENT_LENGTH = 1024;
let didWarnOversizedUserAgent = false;
function isOversizedUserAgent(userAgent) {
    if (userAgent.length <= MAX_USER_AGENT_LENGTH) {
        return false;
    }
    // A 400 response might be more prudent for these requests, but then affected
    // bots see no content at all, so we only warn to keep at least some o11y.
    // warnOnce is a no-op in production, so dedupe manually to warn in every mode.
    if (!didWarnOversizedUserAgent) {
        didWarnOversizedUserAgent = true;
        console.warn(`Received a User-Agent string longer than ${MAX_USER_AGENT_LENGTH} bytes. Skipping bot detection for this request.`);
    }
    return true;
}
function isDomBotUA(userAgent) {
    return !isOversizedUserAgent(userAgent) && HEADLESS_BROWSER_BOT_UA_RE.test(userAgent);
}
function isHtmlLimitedBotUA(userAgent) {
    return !isOversizedUserAgent(userAgent) && _htmlbots.HTML_LIMITED_BOT_UA_RE.test(userAgent);
}
function isBot(userAgent) {
    return isDomBotUA(userAgent) || isHtmlLimitedBotUA(userAgent);
}
function getBotType(userAgent) {
    if (isDomBotUA(userAgent)) {
        return 'dom';
    }
    if (isHtmlLimitedBotUA(userAgent)) {
        return 'html';
    }
    return undefined;
}

//# sourceMappingURL=is-bot.js.map