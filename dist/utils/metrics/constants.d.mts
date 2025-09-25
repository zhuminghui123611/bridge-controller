export declare const UNIFIED_SWAP_BRIDGE_EVENT_CATEGORY = "Unified SwapBridge";
/**
 * These event names map to events defined in the segment-schema: https://github.com/Consensys/segment-schema/tree/main/libraries/events/metamask-cross-chain-swaps
 */
export declare enum UnifiedSwapBridgeEventName {
    ButtonClicked = "Unified SwapBridge Button Clicked",
    PageViewed = "Unified SwapBridge Page Viewed",
    InputChanged = "Unified SwapBridge Input Changed",
    InputSourceDestinationSwitched = "Unified SwapBridge Source Destination Switched",
    QuotesRequested = "Unified SwapBridge Quotes Requested",
    QuotesReceived = "Unified SwapBridge Quotes Received",
    QuotesError = "Unified SwapBridge Quotes Error",
    SnapConfirmationViewed = "Unified SwapBridge Snap Confirmation Page Viewed",
    Submitted = "Unified SwapBridge Submitted",
    Completed = "Unified SwapBridge Completed",
    Failed = "Unified SwapBridge Failed",
    AllQuotesOpened = "Unified SwapBridge All Quotes Opened",
    AllQuotesSorted = "Unified SwapBridge All Quotes Sorted",
    QuoteSelected = "Unified SwapBridge Quote Selected",
    AssetDetailTooltipClicked = "Unified SwapBridge Asset Detail Tooltip Clicked",
    QuotesValidationFailed = "Unified SwapBridge Quotes Failed Validation",
    StatusValidationFailed = "Unified SwapBridge Status Failed Validation"
}
export declare enum AbortReason {
    NewQuoteRequest = "New Quote Request",
    QuoteRequestUpdated = "Quote Request Updated",
    ResetState = "Reset controller state"
}
/**
 * @deprecated remove this event property
 */
export declare enum MetaMetricsSwapsEventSource {
    MainView = "Main View",
    TokenView = "Token View"
}
export declare enum MetricsActionType {
    /**
     * @deprecated new events should use SWAPBRIDGE_V1 instead
     */
    CROSSCHAIN_V1 = "crosschain-v1",
    SWAPBRIDGE_V1 = "swapbridge-v1"
}
export declare enum MetricsSwapType {
    SINGLE = "single_chain",
    CROSSCHAIN = "crosschain"
}
//# sourceMappingURL=constants.d.mts.map