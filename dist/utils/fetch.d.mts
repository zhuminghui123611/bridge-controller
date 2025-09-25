import type { CaipAssetType, CaipChainId, Hex } from "@metamask/utils";
import type { QuoteResponse, FetchFunction, GenericQuoteRequest, BridgeAsset } from "../types.mjs";
export declare const getClientIdHeader: (clientId: string) => {
    'X-Client-Id': string;
};
/**
 * Returns a list of enabled (unblocked) tokens
 *
 * @param chainId - The chain ID to fetch tokens for
 * @param clientId - The client ID for metrics
 * @param fetchFn - The fetch function to use
 * @param bridgeApiBaseUrl - The base URL for the bridge API
 * @returns A list of enabled (unblocked) tokens
 */
export declare function fetchBridgeTokens(chainId: Hex | CaipChainId, clientId: string, fetchFn: FetchFunction, bridgeApiBaseUrl: string): Promise<Record<string, BridgeAsset>>;
/**
 * Converts the generic quote request to the type that the bridge-api expects
 * then fetches quotes from the bridge-api
 *
 * @param request - The quote request
 * @param signal - The abort signal
 * @param clientId - The client ID for metrics
 * @param fetchFn - The fetch function to use
 * @param bridgeApiBaseUrl - The base URL for the bridge API
 * @returns A list of bridge tx quotes
 */
export declare function fetchBridgeQuotes(request: GenericQuoteRequest, signal: AbortSignal | null, clientId: string, fetchFn: FetchFunction, bridgeApiBaseUrl: string): Promise<{
    quotes: QuoteResponse[];
    validationFailures: string[];
}>;
declare const fetchAssetPricesForCurrency: (request: {
    currency: string;
    assetIds: Set<CaipAssetType>;
    clientId: string;
    fetchFn: FetchFunction;
}) => Promise<Record<`${string}:${string}/${string}:${string}`, {
    [currency: string]: string;
}>>;
/**
 * Fetches the asset prices from the price API for multiple currencies
 *
 * @param request - The request object
 * @returns The asset prices by assetId
 */
export declare const fetchAssetPrices: (request: {
    currencies: Set<string>;
} & Omit<Parameters<typeof fetchAssetPricesForCurrency>[0], 'currency'>) => Promise<Record<`${string}:${string}/${string}:${string}`, {
    [currency: string]: string;
} | undefined>>;
export {};
//# sourceMappingURL=fetch.d.mts.map