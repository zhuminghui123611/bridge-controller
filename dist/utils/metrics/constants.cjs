"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricsSwapType = exports.MetricsActionType = exports.MetaMetricsSwapsEventSource = exports.AbortReason = exports.UnifiedSwapBridgeEventName = exports.UNIFIED_SWAP_BRIDGE_EVENT_CATEGORY = void 0;
exports.UNIFIED_SWAP_BRIDGE_EVENT_CATEGORY = 'Unified SwapBridge';
/**
 * These event names map to events defined in the segment-schema: https://github.com/Consensys/segment-schema/tree/main/libraries/events/metamask-cross-chain-swaps
 */
var UnifiedSwapBridgeEventName;
(function (UnifiedSwapBridgeEventName) {
    UnifiedSwapBridgeEventName["ButtonClicked"] = "Unified SwapBridge Button Clicked";
    UnifiedSwapBridgeEventName["PageViewed"] = "Unified SwapBridge Page Viewed";
    UnifiedSwapBridgeEventName["InputChanged"] = "Unified SwapBridge Input Changed";
    UnifiedSwapBridgeEventName["InputSourceDestinationSwitched"] = "Unified SwapBridge Source Destination Switched";
    UnifiedSwapBridgeEventName["QuotesRequested"] = "Unified SwapBridge Quotes Requested";
    UnifiedSwapBridgeEventName["QuotesReceived"] = "Unified SwapBridge Quotes Received";
    UnifiedSwapBridgeEventName["QuotesError"] = "Unified SwapBridge Quotes Error";
    UnifiedSwapBridgeEventName["SnapConfirmationViewed"] = "Unified SwapBridge Snap Confirmation Page Viewed";
    UnifiedSwapBridgeEventName["Submitted"] = "Unified SwapBridge Submitted";
    UnifiedSwapBridgeEventName["Completed"] = "Unified SwapBridge Completed";
    UnifiedSwapBridgeEventName["Failed"] = "Unified SwapBridge Failed";
    UnifiedSwapBridgeEventName["AllQuotesOpened"] = "Unified SwapBridge All Quotes Opened";
    UnifiedSwapBridgeEventName["AllQuotesSorted"] = "Unified SwapBridge All Quotes Sorted";
    UnifiedSwapBridgeEventName["QuoteSelected"] = "Unified SwapBridge Quote Selected";
    UnifiedSwapBridgeEventName["AssetDetailTooltipClicked"] = "Unified SwapBridge Asset Detail Tooltip Clicked";
    UnifiedSwapBridgeEventName["QuotesValidationFailed"] = "Unified SwapBridge Quotes Failed Validation";
    UnifiedSwapBridgeEventName["StatusValidationFailed"] = "Unified SwapBridge Status Failed Validation";
})(UnifiedSwapBridgeEventName || (exports.UnifiedSwapBridgeEventName = UnifiedSwapBridgeEventName = {}));
var AbortReason;
(function (AbortReason) {
    AbortReason["NewQuoteRequest"] = "New Quote Request";
    AbortReason["QuoteRequestUpdated"] = "Quote Request Updated";
    AbortReason["ResetState"] = "Reset controller state";
})(AbortReason || (exports.AbortReason = AbortReason = {}));
/**
 * @deprecated remove this event property
 */
var MetaMetricsSwapsEventSource;
(function (MetaMetricsSwapsEventSource) {
    MetaMetricsSwapsEventSource["MainView"] = "Main View";
    MetaMetricsSwapsEventSource["TokenView"] = "Token View";
})(MetaMetricsSwapsEventSource || (exports.MetaMetricsSwapsEventSource = MetaMetricsSwapsEventSource = {}));
var MetricsActionType;
(function (MetricsActionType) {
    /**
     * @deprecated new events should use SWAPBRIDGE_V1 instead
     */
    MetricsActionType["CROSSCHAIN_V1"] = "crosschain-v1";
    MetricsActionType["SWAPBRIDGE_V1"] = "swapbridge-v1";
})(MetricsActionType || (exports.MetricsActionType = MetricsActionType = {}));
var MetricsSwapType;
(function (MetricsSwapType) {
    MetricsSwapType["SINGLE"] = "single_chain";
    MetricsSwapType["CROSSCHAIN"] = "crosschain";
})(MetricsSwapType || (exports.MetricsSwapType = MetricsSwapType = {}));
//# sourceMappingURL=constants.cjs.map