import type { TraceCallback } from "@metamask/controller-utils";
import type { NetworkClientId } from "@metamask/network-controller";
import type { TransactionController } from "@metamask/transaction-controller";
import { type Hex } from "@metamask/utils";
import { type BridgeClientId, BRIDGE_CONTROLLER_NAME } from "./constants/bridge.cjs";
import { type GenericQuoteRequest, type QuoteResponse, type BridgeControllerState, type BridgeControllerMessenger, type FetchFunction } from "./types.cjs";
import { AbortReason, UnifiedSwapBridgeEventName } from "./utils/metrics/constants.cjs";
import type { RequiredEventContextFromClient } from "./utils/metrics/types.cjs";
import { type CrossChainSwapsEventProperties } from "./utils/metrics/types.cjs";
import { FeatureId } from "./utils/validators.cjs";
/**
 * The input to start polling for the {@link BridgeController}
 *
 * @param networkClientId - The network client ID of the selected network
 * @param updatedQuoteRequest - The updated quote request
 * @param context - The context contains properties that can't be populated by the
 * controller and need to be provided by the client for analytics
 */
type BridgePollingInput = {
    networkClientId: NetworkClientId;
    updatedQuoteRequest: GenericQuoteRequest;
    context: Pick<RequiredEventContextFromClient, UnifiedSwapBridgeEventName.QuotesError>[UnifiedSwapBridgeEventName.QuotesError] & Pick<RequiredEventContextFromClient, UnifiedSwapBridgeEventName.QuotesRequested>[UnifiedSwapBridgeEventName.QuotesRequested];
};
declare const BridgeController_base: (abstract new (...args: any[]) => {
    readonly "__#14@#intervalIds": Record<string, NodeJS.Timeout>;
    "__#14@#intervalLength": number | undefined;
    setIntervalLength(intervalLength: number): void;
    getIntervalLength(): number | undefined;
    _startPolling(input: BridgePollingInput): void;
    _stopPollingByPollingTokenSetId(key: string): void;
    readonly "__#3@#pollingTokenSets": Map<string, Set<string>>;
    "__#3@#callbacks": Map<string, Set<(input: BridgePollingInput) => void>>;
    _executePoll(input: BridgePollingInput): Promise<void>;
    startPolling(input: BridgePollingInput): string;
    stopAllPolling(): void;
    stopPollingByPollingToken(pollingToken: string): void;
    onPollingComplete(input: BridgePollingInput, callback: (input: BridgePollingInput) => void): void;
}) & typeof import("@metamask/base-controller").BaseController;
export declare class BridgeController extends BridgeController_base<typeof BRIDGE_CONTROLLER_NAME, BridgeControllerState, BridgeControllerMessenger> {
    #private;
    constructor({ messenger, state, clientId, getLayer1GasFee, fetchFn, config, trackMetaMetricsFn, traceFn, }: {
        messenger: BridgeControllerMessenger;
        state?: Partial<BridgeControllerState>;
        clientId: BridgeClientId;
        getLayer1GasFee: typeof TransactionController.prototype.getLayer1GasFee;
        fetchFn: FetchFunction;
        config?: {
            customBridgeApiBaseUrl?: string;
        };
        trackMetaMetricsFn: <T extends (typeof UnifiedSwapBridgeEventName)[keyof typeof UnifiedSwapBridgeEventName]>(eventName: T, properties: CrossChainSwapsEventProperties<T>) => void;
        traceFn?: TraceCallback;
    });
    _executePoll: (pollingInput: BridgePollingInput) => Promise<void>;
    updateBridgeQuoteRequestParams: (paramsToUpdate: Partial<GenericQuoteRequest>, context: BridgePollingInput['context']) => Promise<void>;
    /**
     * Fetches quotes for specified request without updating the controller state
     * This method does not start polling for quotes and does not emit UnifiedSwapBridge events
     *
     * @param quoteRequest - The parameters for quote requests to fetch
     * @param abortSignal - The abort signal to cancel all the requests
     * @param featureId - The feature ID that maps to quoteParam overrides from LD
     * @returns A list of validated quotes
     */
    fetchQuotes: (quoteRequest: GenericQuoteRequest, abortSignal?: AbortSignal | null, featureId?: FeatureId | null) => Promise<QuoteResponse[]>;
    stopPollingForQuotes: (reason?: AbortReason) => void;
    resetState: () => void;
    /**
     * Sets the interval length based on the source chain
     */
    setChainIntervalLength: () => void;
    /**
     * This method tracks cross-chain swaps events
     *
     * @param eventName - The name of the event to track
     * @param propertiesFromClient - Properties that can't be calculated from the event name and need to be provided by the client
     * @example
     * this.trackUnifiedSwapBridgeEvent(UnifiedSwapBridgeEventName.ActionOpened, {
     *   location: MetaMetricsSwapsEventSource.MainView,
     * });
     */
    trackUnifiedSwapBridgeEvent: <T extends UnifiedSwapBridgeEventName>(eventName: T, propertiesFromClient: Pick<RequiredEventContextFromClient, T>[T]) => void;
    /**
     *
     * @param contractAddress - The address of the ERC20 token contract
     * @param chainId - The hex chain ID of the bridge network
     * @returns The atomic allowance of the ERC20 token contract
     */
    getBridgeERC20Allowance: (contractAddress: string, chainId: Hex) => Promise<string>;
}
export {};
//# sourceMappingURL=bridge-controller.d.cts.map