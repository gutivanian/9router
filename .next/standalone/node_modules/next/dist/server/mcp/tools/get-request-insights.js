"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "registerGetRequestInsightsTool", {
    enumerable: true,
    get: function() {
        return registerGetRequestInsightsTool;
    }
});
const _zod = /*#__PURE__*/ _interop_require_default(require("next/dist/compiled/zod"));
const _requestinsights = require("../../../shared/lib/request-insights");
const _requestinsightssummary = require("../../../shared/lib/request-insights-summary");
const _requestinsights1 = require("../../lib/trace/request-insights");
const _mcptelemetrytracker = require("../mcp-telemetry-tracker");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const DEFAULT_REQUEST_LIMIT = 20;
const RELATED_REQUEST_LIMIT = 100;
const RELATED_REQUEST_BYTE_LIMIT = 1024 * 1024;
function registerGetRequestInsightsTool(server) {
    server.registerTool('get_request_insights', {
        description: 'List recent Request Insights or inspect a request by ID, using the in-memory request window. Useful for debugging slow renders, server fetches, cache behavior, and request timelines without an external OTEL collector. Requires experimental.requestInsights.',
        inputSchema: {
            requestId: _zod.default.string().optional(),
            htmlRequestId: _zod.default.string().optional()
        }
    }, async (request)=>{
        _mcptelemetrytracker.mcpTelemetryTracker.recordToolCall('mcp/get_request_insights');
        if (!(0, _requestinsights1.isRequestInsightsEnabled)()) {
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            error: 'Request Insights is not enabled. Set experimental.requestInsights = true in next.config.js and restart next dev.'
                        })
                    }
                ]
            };
        }
        const snapshot = (0, _requestinsights1.getRequestInsightsSnapshot)();
        const memoryRequests = snapshot.requests.filter((insight)=>{
            return (request.requestId === undefined || (0, _requestinsights.isRequestInsightFor)(insight, request.requestId)) && (request.htmlRequestId === undefined || insight.htmlRequestId === request.htmlRequestId);
        });
        if (request.requestId === undefined && request.htmlRequestId === undefined) {
            return {
                content: [
                    {
                        type: 'text',
                        text: JSON.stringify({
                            requests: snapshot.requests.slice(-DEFAULT_REQUEST_LIMIT).map(_requestinsightssummary.summarizeRequestInsight),
                            hint: 'Pass requestId for a full trace or htmlRequestId for related requests.'
                        }, null, 2)
                    }
                ]
            };
        }
        let truncated = memoryRequests.length > RELATED_REQUEST_LIMIT;
        const requests = request.htmlRequestId ? memoryRequests.slice(-RELATED_REQUEST_LIMIT) : memoryRequests;
        if (request.htmlRequestId) {
            while(requests.length > 1 && Buffer.byteLength(JSON.stringify(requests), 'utf8') > RELATED_REQUEST_BYTE_LIMIT){
                requests.shift();
                truncated = true;
            }
        }
        return {
            content: [
                {
                    type: 'text',
                    text: JSON.stringify({
                        requests,
                        truncated
                    }, null, 2)
                }
            ]
        };
    });
}

//# sourceMappingURL=get-request-insights.js.map