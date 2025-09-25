import type { CurrencyRateState, MultichainAssetsRatesControllerState, TokenRatesControllerState } from "@metamask/assets-controllers";
import type { GasFeeEstimates } from "@metamask/gas-fee-controller";
import type { BridgeControllerState, ExchangeRate, GenericQuoteRequest, QuoteMetadata, QuoteResponse } from "./types.cjs";
import { SortOrder } from "./types.cjs";
import { getDefaultSlippagePercentage } from "./utils/slippage.cjs";
/**
 * The controller states that provide exchange rates
 */
type ExchangeRateControllerState = MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, 'assetExchangeRates'>;
/**
 * The state of the bridge controller and all its dependency controllers
 */
type RemoteFeatureFlagControllerState = {
    remoteFeatureFlags: {
        bridgeConfig: unknown;
    };
};
export type BridgeAppState = BridgeControllerState & {
    gasFeeEstimates: GasFeeEstimates;
} & ExchangeRateControllerState & {
    participateInMetaMetrics: boolean;
} & RemoteFeatureFlagControllerState;
/**
 * Required parameters that clients must provide for the bridge quotes selector
 */
type BridgeQuotesClientParams = {
    sortOrder: SortOrder;
    selectedQuote: (QuoteResponse & QuoteMetadata) | null;
};
/**
 * Selects the bridge feature flags
 *
 * @param state - The state of the bridge controller
 * @returns The bridge feature flags
 *
 * @example
 * ```ts
 * const featureFlags = useSelector(state => selectBridgeFeatureFlags(state));
 *
 * Or
 *
 * export const selectBridgeFeatureFlags = createSelector(
 * selectRemoteFeatureFlags,
 *  (remoteFeatureFlags) =>
 *    selectBridgeFeatureFlagsBase({
 *      bridgeConfig: remoteFeatureFlags.bridgeConfig,
 *    }),
 * );
 * ```
 */
export declare const selectBridgeFeatureFlags: ((state: RemoteFeatureFlagControllerState) => {
    support: boolean;
    chains: Record<string, {
        isActiveSrc: boolean;
        isActiveDest: boolean;
        refreshRate?: number | undefined;
        topAssets?: string[] | undefined;
        stablecoins?: string[] | undefined;
        isUnifiedUIEnabled?: boolean | undefined;
        isSingleSwapBridgeButtonEnabled?: boolean | undefined;
        isGaslessSwapEnabled?: boolean | undefined;
        noFeeAssets?: string[] | undefined;
    }>;
    refreshRate: number;
    minimumVersion: string;
    maxRefreshCount: number;
    priceImpactThreshold?: {
        normal: number;
        gasless: number;
    } | undefined;
    quoteRequestOverrides?: Record<import(".").FeatureId, {
        aggIds?: string[] | undefined;
        bridgeIds?: string[] | undefined;
        noFee?: boolean | undefined;
    } | undefined> | undefined;
}) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: any) => {
        support: boolean;
        chains: Record<string, {
            isActiveSrc: boolean;
            isActiveDest: boolean;
            refreshRate?: number | undefined;
            topAssets?: string[] | undefined;
            stablecoins?: string[] | undefined;
            isUnifiedUIEnabled?: boolean | undefined;
            isSingleSwapBridgeButtonEnabled?: boolean | undefined;
            isGaslessSwapEnabled?: boolean | undefined;
            noFeeAssets?: string[] | undefined;
        }>;
        refreshRate: number;
        minimumVersion: string;
        maxRefreshCount: number;
        priceImpactThreshold?: {
            normal: number;
            gasless: number;
        } | undefined;
        quoteRequestOverrides?: Record<import(".").FeatureId, {
            aggIds?: string[] | undefined;
            bridgeIds?: string[] | undefined;
            noFee?: boolean | undefined;
        } | undefined> | undefined;
    };
    memoizedResultFunc: ((resultFuncArgs_0: any) => {
        support: boolean;
        chains: Record<string, {
            isActiveSrc: boolean;
            isActiveDest: boolean;
            refreshRate?: number | undefined;
            topAssets?: string[] | undefined;
            stablecoins?: string[] | undefined;
            isUnifiedUIEnabled?: boolean | undefined;
            isSingleSwapBridgeButtonEnabled?: boolean | undefined;
            isGaslessSwapEnabled?: boolean | undefined;
            noFeeAssets?: string[] | undefined;
        }>;
        refreshRate: number;
        minimumVersion: string;
        maxRefreshCount: number;
        priceImpactThreshold?: {
            normal: number;
            gasless: number;
        } | undefined;
        quoteRequestOverrides?: Record<import(".").FeatureId, {
            aggIds?: string[] | undefined;
            bridgeIds?: string[] | undefined;
            noFee?: boolean | undefined;
        } | undefined> | undefined;
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => {
        support: boolean;
        chains: Record<string, {
            isActiveSrc: boolean;
            isActiveDest: boolean;
            refreshRate?: number | undefined;
            topAssets?: string[] | undefined;
            stablecoins?: string[] | undefined;
            isUnifiedUIEnabled?: boolean | undefined;
            isSingleSwapBridgeButtonEnabled?: boolean | undefined;
            isGaslessSwapEnabled?: boolean | undefined;
            noFeeAssets?: string[] | undefined;
        }>;
        refreshRate: number;
        minimumVersion: string;
        maxRefreshCount: number;
        priceImpactThreshold?: {
            normal: number;
            gasless: number;
        } | undefined;
        quoteRequestOverrides?: Record<import(".").FeatureId, {
            aggIds?: string[] | undefined;
            bridgeIds?: string[] | undefined;
            noFee?: boolean | undefined;
        } | undefined> | undefined;
    };
    dependencies: [(state: RemoteFeatureFlagControllerState) => unknown];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    argsMemoize: typeof import("reselect").weakMapMemoize;
    memoize: typeof import("reselect").weakMapMemoize;
};
/**
 * Selects the asset exchange rate for a given chain and address
 *
 * @param state The state of the bridge controller and its dependency controllers
 * @param chainId The chain ID of the asset
 * @param address The address of the asset
 * @returns The asset exchange rate for the given chain and address
 */
export declare const selectExchangeRateByChainIdAndAddress: (state: BridgeAppState, chainId?: GenericQuoteRequest['srcChainId'], address?: GenericQuoteRequest['srcTokenAddress']) => ExchangeRate;
/**
 * Checks whether an exchange rate is available for a given chain and address
 *
 * @param params The parameters to pass to {@link getExchangeRateByChainIdAndAddress}
 * @returns Whether an exchange rate is available for the given chain and address
 */
export declare const selectIsAssetExchangeRateInState: (exchangeRateSources: ExchangeRateControllerState, chainId?: string | number | undefined, address?: string | undefined) => boolean;
export declare const selectIsQuoteExpired: ((state: RemoteFeatureFlagControllerState & BridgeControllerState & {
    gasFeeEstimates: GasFeeEstimates;
} & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
    participateInMetaMetrics: boolean;
}, __: any, currentTimeInMs: number) => boolean) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: boolean, resultFuncArgs_1: number | null, resultFuncArgs_2: number, resultFuncArgs_3: number) => boolean;
    memoizedResultFunc: ((resultFuncArgs_0: boolean, resultFuncArgs_1: number | null, resultFuncArgs_2: number, resultFuncArgs_3: number) => boolean) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => boolean;
    dependencies: [((state: RemoteFeatureFlagControllerState & BridgeControllerState & {
        gasFeeEstimates: GasFeeEstimates;
    } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
        participateInMetaMetrics: boolean;
    }) => boolean) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            support: boolean;
            chains: Record<string, {
                isActiveSrc: boolean;
                isActiveDest: boolean;
                refreshRate?: number | undefined;
                topAssets?: string[] | undefined;
                stablecoins?: string[] | undefined;
                isUnifiedUIEnabled?: boolean | undefined;
                isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                isGaslessSwapEnabled?: boolean | undefined;
                noFeeAssets?: string[] | undefined;
            }>;
            refreshRate: number;
            minimumVersion: string;
            maxRefreshCount: number;
            priceImpactThreshold?: {
                normal: number;
                gasless: number;
            } | undefined;
            quoteRequestOverrides?: Record<import(".").FeatureId, {
                aggIds?: string[] | undefined;
                bridgeIds?: string[] | undefined;
                noFee?: boolean | undefined;
            } | undefined> | undefined;
        }, resultFuncArgs_1: boolean | undefined, resultFuncArgs_2: number) => boolean;
        memoizedResultFunc: ((resultFuncArgs_0: {
            support: boolean;
            chains: Record<string, {
                isActiveSrc: boolean;
                isActiveDest: boolean;
                refreshRate?: number | undefined;
                topAssets?: string[] | undefined;
                stablecoins?: string[] | undefined;
                isUnifiedUIEnabled?: boolean | undefined;
                isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                isGaslessSwapEnabled?: boolean | undefined;
                noFeeAssets?: string[] | undefined;
            }>;
            refreshRate: number;
            minimumVersion: string;
            maxRefreshCount: number;
            priceImpactThreshold?: {
                normal: number;
                gasless: number;
            } | undefined;
            quoteRequestOverrides?: Record<import(".").FeatureId, {
                aggIds?: string[] | undefined;
                bridgeIds?: string[] | undefined;
                noFee?: boolean | undefined;
            } | undefined> | undefined;
        }, resultFuncArgs_1: boolean | undefined, resultFuncArgs_2: number) => boolean) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => boolean;
        dependencies: [((state: RemoteFeatureFlagControllerState) => {
            support: boolean;
            chains: Record<string, {
                isActiveSrc: boolean;
                isActiveDest: boolean;
                refreshRate?: number | undefined;
                topAssets?: string[] | undefined;
                stablecoins?: string[] | undefined;
                isUnifiedUIEnabled?: boolean | undefined;
                isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                isGaslessSwapEnabled?: boolean | undefined;
                noFeeAssets?: string[] | undefined;
            }>;
            refreshRate: number;
            minimumVersion: string;
            maxRefreshCount: number;
            priceImpactThreshold?: {
                normal: number;
                gasless: number;
            } | undefined;
            quoteRequestOverrides?: Record<import(".").FeatureId, {
                aggIds?: string[] | undefined;
                bridgeIds?: string[] | undefined;
                noFee?: boolean | undefined;
            } | undefined> | undefined;
        }) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: any) => {
                support: boolean;
                chains: Record<string, {
                    isActiveSrc: boolean;
                    isActiveDest: boolean;
                    refreshRate?: number | undefined;
                    topAssets?: string[] | undefined;
                    stablecoins?: string[] | undefined;
                    isUnifiedUIEnabled?: boolean | undefined;
                    isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                    isGaslessSwapEnabled?: boolean | undefined;
                    noFeeAssets?: string[] | undefined;
                }>;
                refreshRate: number;
                minimumVersion: string;
                maxRefreshCount: number;
                priceImpactThreshold?: {
                    normal: number;
                    gasless: number;
                } | undefined;
                quoteRequestOverrides?: Record<import(".").FeatureId, {
                    aggIds?: string[] | undefined;
                    bridgeIds?: string[] | undefined;
                    noFee?: boolean | undefined;
                } | undefined> | undefined;
            };
            memoizedResultFunc: ((resultFuncArgs_0: any) => {
                support: boolean;
                chains: Record<string, {
                    isActiveSrc: boolean;
                    isActiveDest: boolean;
                    refreshRate?: number | undefined;
                    topAssets?: string[] | undefined;
                    stablecoins?: string[] | undefined;
                    isUnifiedUIEnabled?: boolean | undefined;
                    isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                    isGaslessSwapEnabled?: boolean | undefined;
                    noFeeAssets?: string[] | undefined;
                }>;
                refreshRate: number;
                minimumVersion: string;
                maxRefreshCount: number;
                priceImpactThreshold?: {
                    normal: number;
                    gasless: number;
                } | undefined;
                quoteRequestOverrides?: Record<import(".").FeatureId, {
                    aggIds?: string[] | undefined;
                    bridgeIds?: string[] | undefined;
                    noFee?: boolean | undefined;
                } | undefined> | undefined;
            }) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => {
                support: boolean;
                chains: Record<string, {
                    isActiveSrc: boolean;
                    isActiveDest: boolean;
                    refreshRate?: number | undefined;
                    topAssets?: string[] | undefined;
                    stablecoins?: string[] | undefined;
                    isUnifiedUIEnabled?: boolean | undefined;
                    isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                    isGaslessSwapEnabled?: boolean | undefined;
                    noFeeAssets?: string[] | undefined;
                }>;
                refreshRate: number;
                minimumVersion: string;
                maxRefreshCount: number;
                priceImpactThreshold?: {
                    normal: number;
                    gasless: number;
                } | undefined;
                quoteRequestOverrides?: Record<import(".").FeatureId, {
                    aggIds?: string[] | undefined;
                    bridgeIds?: string[] | undefined;
                    noFee?: boolean | undefined;
                } | undefined> | undefined;
            };
            dependencies: [(state: RemoteFeatureFlagControllerState) => unknown];
            recomputations: () => number;
            resetRecomputations: () => void;
            dependencyRecomputations: () => number;
            resetDependencyRecomputations: () => void;
        } & {
            argsMemoize: typeof import("reselect").weakMapMemoize;
            memoize: typeof import("reselect").weakMapMemoize;
        }, (state: BridgeAppState) => boolean | undefined, (state: BridgeAppState) => number];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        argsMemoize: typeof import("reselect").weakMapMemoize;
        memoize: typeof import("reselect").weakMapMemoize;
    }, ({ quotesLastFetched }: BridgeAppState) => number | null, ((state: RemoteFeatureFlagControllerState & BridgeControllerState & {
        gasFeeEstimates: GasFeeEstimates;
    } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
        participateInMetaMetrics: boolean;
    }) => number) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            support: boolean;
            chains: Record<string, {
                isActiveSrc: boolean;
                isActiveDest: boolean;
                refreshRate?: number | undefined;
                topAssets?: string[] | undefined;
                stablecoins?: string[] | undefined;
                isUnifiedUIEnabled?: boolean | undefined;
                isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                isGaslessSwapEnabled?: boolean | undefined;
                noFeeAssets?: string[] | undefined;
            }>;
            refreshRate: number;
            minimumVersion: string;
            maxRefreshCount: number;
            priceImpactThreshold?: {
                normal: number;
                gasless: number;
            } | undefined;
            quoteRequestOverrides?: Record<import(".").FeatureId, {
                aggIds?: string[] | undefined;
                bridgeIds?: string[] | undefined;
                noFee?: boolean | undefined;
            } | undefined> | undefined;
        }, resultFuncArgs_1: string | number | undefined) => number;
        memoizedResultFunc: ((resultFuncArgs_0: {
            support: boolean;
            chains: Record<string, {
                isActiveSrc: boolean;
                isActiveDest: boolean;
                refreshRate?: number | undefined;
                topAssets?: string[] | undefined;
                stablecoins?: string[] | undefined;
                isUnifiedUIEnabled?: boolean | undefined;
                isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                isGaslessSwapEnabled?: boolean | undefined;
                noFeeAssets?: string[] | undefined;
            }>;
            refreshRate: number;
            minimumVersion: string;
            maxRefreshCount: number;
            priceImpactThreshold?: {
                normal: number;
                gasless: number;
            } | undefined;
            quoteRequestOverrides?: Record<import(".").FeatureId, {
                aggIds?: string[] | undefined;
                bridgeIds?: string[] | undefined;
                noFee?: boolean | undefined;
            } | undefined> | undefined;
        }, resultFuncArgs_1: string | number | undefined) => number) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => number;
        dependencies: [((state: RemoteFeatureFlagControllerState) => {
            support: boolean;
            chains: Record<string, {
                isActiveSrc: boolean;
                isActiveDest: boolean;
                refreshRate?: number | undefined;
                topAssets?: string[] | undefined;
                stablecoins?: string[] | undefined;
                isUnifiedUIEnabled?: boolean | undefined;
                isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                isGaslessSwapEnabled?: boolean | undefined;
                noFeeAssets?: string[] | undefined;
            }>;
            refreshRate: number;
            minimumVersion: string;
            maxRefreshCount: number;
            priceImpactThreshold?: {
                normal: number;
                gasless: number;
            } | undefined;
            quoteRequestOverrides?: Record<import(".").FeatureId, {
                aggIds?: string[] | undefined;
                bridgeIds?: string[] | undefined;
                noFee?: boolean | undefined;
            } | undefined> | undefined;
        }) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: any) => {
                support: boolean;
                chains: Record<string, {
                    isActiveSrc: boolean;
                    isActiveDest: boolean;
                    refreshRate?: number | undefined;
                    topAssets?: string[] | undefined;
                    stablecoins?: string[] | undefined;
                    isUnifiedUIEnabled?: boolean | undefined;
                    isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                    isGaslessSwapEnabled?: boolean | undefined;
                    noFeeAssets?: string[] | undefined;
                }>;
                refreshRate: number;
                minimumVersion: string;
                maxRefreshCount: number;
                priceImpactThreshold?: {
                    normal: number;
                    gasless: number;
                } | undefined;
                quoteRequestOverrides?: Record<import(".").FeatureId, {
                    aggIds?: string[] | undefined;
                    bridgeIds?: string[] | undefined;
                    noFee?: boolean | undefined;
                } | undefined> | undefined;
            };
            memoizedResultFunc: ((resultFuncArgs_0: any) => {
                support: boolean;
                chains: Record<string, {
                    isActiveSrc: boolean;
                    isActiveDest: boolean;
                    refreshRate?: number | undefined;
                    topAssets?: string[] | undefined;
                    stablecoins?: string[] | undefined;
                    isUnifiedUIEnabled?: boolean | undefined;
                    isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                    isGaslessSwapEnabled?: boolean | undefined;
                    noFeeAssets?: string[] | undefined;
                }>;
                refreshRate: number;
                minimumVersion: string;
                maxRefreshCount: number;
                priceImpactThreshold?: {
                    normal: number;
                    gasless: number;
                } | undefined;
                quoteRequestOverrides?: Record<import(".").FeatureId, {
                    aggIds?: string[] | undefined;
                    bridgeIds?: string[] | undefined;
                    noFee?: boolean | undefined;
                } | undefined> | undefined;
            }) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => {
                support: boolean;
                chains: Record<string, {
                    isActiveSrc: boolean;
                    isActiveDest: boolean;
                    refreshRate?: number | undefined;
                    topAssets?: string[] | undefined;
                    stablecoins?: string[] | undefined;
                    isUnifiedUIEnabled?: boolean | undefined;
                    isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                    isGaslessSwapEnabled?: boolean | undefined;
                    noFeeAssets?: string[] | undefined;
                }>;
                refreshRate: number;
                minimumVersion: string;
                maxRefreshCount: number;
                priceImpactThreshold?: {
                    normal: number;
                    gasless: number;
                } | undefined;
                quoteRequestOverrides?: Record<import(".").FeatureId, {
                    aggIds?: string[] | undefined;
                    bridgeIds?: string[] | undefined;
                    noFee?: boolean | undefined;
                } | undefined> | undefined;
            };
            dependencies: [(state: RemoteFeatureFlagControllerState) => unknown];
            recomputations: () => number;
            resetRecomputations: () => void;
            dependencyRecomputations: () => number;
            resetDependencyRecomputations: () => void;
        } & {
            argsMemoize: typeof import("reselect").weakMapMemoize;
            memoize: typeof import("reselect").weakMapMemoize;
        }, (state: BridgeAppState) => string | number | undefined];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        argsMemoize: typeof import("reselect").weakMapMemoize;
        memoize: typeof import("reselect").weakMapMemoize;
    }, (_: BridgeAppState, __: any, currentTimeInMs: number) => number];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    argsMemoize: typeof import("reselect").weakMapMemoize;
    memoize: typeof import("reselect").weakMapMemoize;
};
/**
 * Selects sorted cross-chain swap quotes. By default, the quotes are sorted by cost in ascending order.
 *
 * @param state - The state of the bridge controller and its dependency controllers
 * @param sortOrder - The sort order of the quotes
 * @param selectedQuote - The quote that is currently selected by the user, should be cleared by clients when the req params change
 * @returns The activeQuote, recommendedQuote, sortedQuotes, and other quote fetching metadata
 *
 * @example
 * ```ts
 * const quotes = useSelector(state => selectBridgeQuotes(
 *   { ...state.metamask, bridgeConfig: remoteFeatureFlags.bridgeConfig },
 *   {
 *     sortOrder: state.bridge.sortOrder,
 *     selectedQuote: state.bridge.selectedQuote,
 *   }
 * ));
 * ```
 */
export declare const selectBridgeQuotes: ((state: BridgeControllerState & {
    gasFeeEstimates: GasFeeEstimates;
} & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
    participateInMetaMetrics: boolean;
} & RemoteFeatureFlagControllerState, params_0: BridgeQuotesClientParams) => {
    sortedQuotes: ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata)[];
    recommendedQuote: ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata) | null;
    activeQuote: ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata) | null;
    quotesLastFetchedMs: number | null;
    isLoading: boolean;
    quoteFetchError: string | null;
    quotesRefreshCount: number;
    quotesInitialLoadTimeMs: number | null;
    isQuoteGoingToRefresh: boolean;
}) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: string | null, resultFuncArgs_1: number, resultFuncArgs_2: ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata)[], resultFuncArgs_3: ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata) | null, resultFuncArgs_4: ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata) | null, resultFuncArgs_5: number | null, resultFuncArgs_6: boolean, resultFuncArgs_7: number | null, resultFuncArgs_8: boolean) => {
        sortedQuotes: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata)[];
        recommendedQuote: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null;
        activeQuote: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null;
        quotesLastFetchedMs: number | null;
        isLoading: boolean;
        quoteFetchError: string | null;
        quotesRefreshCount: number;
        quotesInitialLoadTimeMs: number | null;
        isQuoteGoingToRefresh: boolean;
    };
    memoizedResultFunc: ((resultFuncArgs_0: string | null, resultFuncArgs_1: number, resultFuncArgs_2: ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata)[], resultFuncArgs_3: ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata) | null, resultFuncArgs_4: ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata) | null, resultFuncArgs_5: number | null, resultFuncArgs_6: boolean, resultFuncArgs_7: number | null, resultFuncArgs_8: boolean) => {
        sortedQuotes: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata)[];
        recommendedQuote: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null;
        activeQuote: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null;
        quotesLastFetchedMs: number | null;
        isLoading: boolean;
        quoteFetchError: string | null;
        quotesRefreshCount: number;
        quotesInitialLoadTimeMs: number | null;
        isQuoteGoingToRefresh: boolean;
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => {
        sortedQuotes: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata)[];
        recommendedQuote: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null;
        activeQuote: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null;
        quotesLastFetchedMs: number | null;
        isLoading: boolean;
        quoteFetchError: string | null;
        quotesRefreshCount: number;
        quotesInitialLoadTimeMs: number | null;
        isQuoteGoingToRefresh: boolean;
    };
    dependencies: [(state: BridgeAppState) => string | null, (state: BridgeAppState) => number, ((state: BridgeControllerState & {
        gasFeeEstimates: GasFeeEstimates;
    } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
        participateInMetaMetrics: boolean;
    } & RemoteFeatureFlagControllerState, params_0: BridgeQuotesClientParams) => ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata)[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            sentAmount: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            toTokenAmount: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            minToTokenAmount: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            swapRate: string;
            totalNetworkFee: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            totalMaxNetworkFee: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
            adjustedReturn: {
                valueInCurrency: string | null;
                usd: string | null;
            };
            cost: {
                valueInCurrency: string | null;
                usd: string | null;
            };
            includedTxFees: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            } | null;
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | (string & {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            });
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
            l1GasFeesInHexWei?: string | undefined;
            solanaFeesInLamports?: string | undefined;
        }[], resultFuncArgs_1: SortOrder) => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata)[];
        memoizedResultFunc: ((resultFuncArgs_0: {
            sentAmount: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            toTokenAmount: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            minToTokenAmount: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            swapRate: string;
            totalNetworkFee: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            totalMaxNetworkFee: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
            adjustedReturn: {
                valueInCurrency: string | null;
                usd: string | null;
            };
            cost: {
                valueInCurrency: string | null;
                usd: string | null;
            };
            includedTxFees: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            } | null;
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | (string & {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            });
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
            l1GasFeesInHexWei?: string | undefined;
            solanaFeesInLamports?: string | undefined;
        }[], resultFuncArgs_1: SortOrder) => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata)[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata)[];
        dependencies: [((state: BridgeControllerState & {
            gasFeeEstimates: GasFeeEstimates;
        } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
            participateInMetaMetrics: boolean;
        } & RemoteFeatureFlagControllerState) => {
            sentAmount: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            toTokenAmount: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            minToTokenAmount: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            swapRate: string;
            totalNetworkFee: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            totalMaxNetworkFee: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            };
            gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
            adjustedReturn: {
                valueInCurrency: string | null;
                usd: string | null;
            };
            cost: {
                valueInCurrency: string | null;
                usd: string | null;
            };
            includedTxFees: {
                amount: string;
                valueInCurrency: string | null;
                usd: string | null;
            } | null;
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | (string & {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            });
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
            l1GasFeesInHexWei?: string | undefined;
            solanaFeesInLamports?: string | undefined;
        }[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & import("./types.cjs").L1GasFees & import("./types.cjs").SolanaFees)[], resultFuncArgs_1: {
                estimatedBaseFeeInDecGwei: string;
                maxPriorityFeePerGasInDecGwei: string;
                maxFeePerGasInDecGwei: string;
            }, resultFuncArgs_2: ExchangeRate, resultFuncArgs_3: ExchangeRate, resultFuncArgs_4: ExchangeRate) => {
                sentAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                toTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                minToTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                swapRate: string;
                totalNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                totalMaxNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                adjustedReturn: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                cost: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                includedTxFees: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                } | null;
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | (string & {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                });
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
                l1GasFeesInHexWei?: string | undefined;
                solanaFeesInLamports?: string | undefined;
            }[];
            memoizedResultFunc: ((resultFuncArgs_0: ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & import("./types.cjs").L1GasFees & import("./types.cjs").SolanaFees)[], resultFuncArgs_1: {
                estimatedBaseFeeInDecGwei: string;
                maxPriorityFeePerGasInDecGwei: string;
                maxFeePerGasInDecGwei: string;
            }, resultFuncArgs_2: ExchangeRate, resultFuncArgs_3: ExchangeRate, resultFuncArgs_4: ExchangeRate) => {
                sentAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                toTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                minToTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                swapRate: string;
                totalNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                totalMaxNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                adjustedReturn: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                cost: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                includedTxFees: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                } | null;
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | (string & {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                });
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
                l1GasFeesInHexWei?: string | undefined;
                solanaFeesInLamports?: string | undefined;
            }[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => {
                sentAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                toTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                minToTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                swapRate: string;
                totalNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                totalMaxNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                adjustedReturn: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                cost: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                includedTxFees: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                } | null;
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | (string & {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                });
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
                l1GasFeesInHexWei?: string | undefined;
                solanaFeesInLamports?: string | undefined;
            }[];
            dependencies: [({ quotes }: BridgeAppState) => ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & import("./types.cjs").L1GasFees & import("./types.cjs").SolanaFees)[], ((state: BridgeControllerState & {
                gasFeeEstimates: GasFeeEstimates;
            } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                participateInMetaMetrics: boolean;
            } & RemoteFeatureFlagControllerState) => {
                estimatedBaseFeeInDecGwei: string;
                maxPriorityFeePerGasInDecGwei: string;
                maxFeePerGasInDecGwei: string;
            }) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: string, resultFuncArgs_1: string, resultFuncArgs_2: string) => {
                    estimatedBaseFeeInDecGwei: string;
                    maxPriorityFeePerGasInDecGwei: string;
                    maxFeePerGasInDecGwei: string;
                };
                memoizedResultFunc: ((resultFuncArgs_0: string, resultFuncArgs_1: string, resultFuncArgs_2: string) => {
                    estimatedBaseFeeInDecGwei: string;
                    maxPriorityFeePerGasInDecGwei: string;
                    maxFeePerGasInDecGwei: string;
                }) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => {
                    estimatedBaseFeeInDecGwei: string;
                    maxPriorityFeePerGasInDecGwei: string;
                    maxFeePerGasInDecGwei: string;
                };
                dependencies: [({ gasFeeEstimates }: BridgeAppState) => string, ({ gasFeeEstimates }: BridgeAppState) => string, ({ gasFeeEstimates }: BridgeAppState) => string];
                recomputations: () => number;
                resetRecomputations: () => void;
                dependencyRecomputations: () => number;
                resetDependencyRecomputations: () => void;
            } & {
                argsMemoize: typeof import("reselect").weakMapMemoize;
                memoize: typeof import("reselect").weakMapMemoize;
            }, ((state: BridgeControllerState & {
                gasFeeEstimates: GasFeeEstimates;
            } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                participateInMetaMetrics: boolean;
            } & RemoteFeatureFlagControllerState) => ExchangeRate) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate;
                memoizedResultFunc: ((resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => ExchangeRate;
                dependencies: [(state: BridgeAppState) => BridgeAppState, ({ quoteRequest: { srcChainId } }: BridgeAppState) => string | number | undefined, ({ quoteRequest: { srcTokenAddress } }: BridgeAppState) => string | undefined];
                recomputations: () => number;
                resetRecomputations: () => void;
                dependencyRecomputations: () => number;
                resetDependencyRecomputations: () => void;
            } & {
                argsMemoize: typeof import("reselect").weakMapMemoize;
                memoize: typeof import("reselect").weakMapMemoize;
            }, ((state: BridgeControllerState & {
                gasFeeEstimates: GasFeeEstimates;
            } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                participateInMetaMetrics: boolean;
            } & RemoteFeatureFlagControllerState) => ExchangeRate) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate;
                memoizedResultFunc: ((resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => ExchangeRate;
                dependencies: [(state: BridgeAppState) => BridgeAppState, ({ quoteRequest: { destChainId } }: BridgeAppState) => string | number | undefined, ({ quoteRequest: { destTokenAddress } }: BridgeAppState) => string | undefined];
                recomputations: () => number;
                resetRecomputations: () => void;
                dependencyRecomputations: () => number;
                resetDependencyRecomputations: () => void;
            } & {
                argsMemoize: typeof import("reselect").weakMapMemoize;
                memoize: typeof import("reselect").weakMapMemoize;
            }, ((state: BridgeControllerState & {
                gasFeeEstimates: GasFeeEstimates;
            } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                participateInMetaMetrics: boolean;
            } & RemoteFeatureFlagControllerState) => ExchangeRate) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined) => ExchangeRate;
                memoizedResultFunc: ((resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined) => ExchangeRate) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => ExchangeRate;
                dependencies: [(state: BridgeAppState) => BridgeAppState, ({ quoteRequest: { srcChainId } }: BridgeAppState) => string | number | undefined];
                recomputations: () => number;
                resetRecomputations: () => void;
                dependencyRecomputations: () => number;
                resetDependencyRecomputations: () => void;
            } & {
                argsMemoize: typeof import("reselect").weakMapMemoize;
                memoize: typeof import("reselect").weakMapMemoize;
            }];
            recomputations: () => number;
            resetRecomputations: () => void;
            dependencyRecomputations: () => number;
            resetDependencyRecomputations: () => void;
        } & {
            argsMemoize: typeof import("reselect").weakMapMemoize;
            memoize: typeof import("reselect").weakMapMemoize;
        }, (_: BridgeAppState, { sortOrder }: BridgeQuotesClientParams) => SortOrder];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        argsMemoize: typeof import("reselect").weakMapMemoize;
        memoize: typeof import("reselect").weakMapMemoize;
    }, ((state: BridgeControllerState & {
        gasFeeEstimates: GasFeeEstimates;
    } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
        participateInMetaMetrics: boolean;
    } & RemoteFeatureFlagControllerState, params_0: BridgeQuotesClientParams) => ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata) | null) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata)[]) => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null;
        memoizedResultFunc: ((resultFuncArgs_0: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata)[]) => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null;
        dependencies: [((state: BridgeControllerState & {
            gasFeeEstimates: GasFeeEstimates;
        } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
            participateInMetaMetrics: boolean;
        } & RemoteFeatureFlagControllerState, params_0: BridgeQuotesClientParams) => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata)[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: {
                sentAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                toTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                minToTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                swapRate: string;
                totalNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                totalMaxNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                adjustedReturn: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                cost: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                includedTxFees: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                } | null;
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | (string & {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                });
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
                l1GasFeesInHexWei?: string | undefined;
                solanaFeesInLamports?: string | undefined;
            }[], resultFuncArgs_1: SortOrder) => ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & QuoteMetadata)[];
            memoizedResultFunc: ((resultFuncArgs_0: {
                sentAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                toTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                minToTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                swapRate: string;
                totalNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                totalMaxNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                adjustedReturn: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                cost: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                includedTxFees: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                } | null;
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | (string & {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                });
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
                l1GasFeesInHexWei?: string | undefined;
                solanaFeesInLamports?: string | undefined;
            }[], resultFuncArgs_1: SortOrder) => ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & QuoteMetadata)[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & QuoteMetadata)[];
            dependencies: [((state: BridgeControllerState & {
                gasFeeEstimates: GasFeeEstimates;
            } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                participateInMetaMetrics: boolean;
            } & RemoteFeatureFlagControllerState) => {
                sentAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                toTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                minToTokenAmount: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                swapRate: string;
                totalNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                totalMaxNetworkFee: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                adjustedReturn: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                cost: {
                    valueInCurrency: string | null;
                    usd: string | null;
                };
                includedTxFees: {
                    amount: string;
                    valueInCurrency: string | null;
                    usd: string | null;
                } | null;
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | (string & {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                });
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
                l1GasFeesInHexWei?: string | undefined;
                solanaFeesInLamports?: string | undefined;
            }[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: ({
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: string | {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & {
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & import("./types.cjs").L1GasFees & import("./types.cjs").SolanaFees)[], resultFuncArgs_1: {
                    estimatedBaseFeeInDecGwei: string;
                    maxPriorityFeePerGasInDecGwei: string;
                    maxFeePerGasInDecGwei: string;
                }, resultFuncArgs_2: ExchangeRate, resultFuncArgs_3: ExchangeRate, resultFuncArgs_4: ExchangeRate) => {
                    sentAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    toTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    minToTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    swapRate: string;
                    totalNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    totalMaxNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                    adjustedReturn: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    cost: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    includedTxFees: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    } | null;
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | (string & {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    });
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                    l1GasFeesInHexWei?: string | undefined;
                    solanaFeesInLamports?: string | undefined;
                }[];
                memoizedResultFunc: ((resultFuncArgs_0: ({
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: string | {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & {
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & import("./types.cjs").L1GasFees & import("./types.cjs").SolanaFees)[], resultFuncArgs_1: {
                    estimatedBaseFeeInDecGwei: string;
                    maxPriorityFeePerGasInDecGwei: string;
                    maxFeePerGasInDecGwei: string;
                }, resultFuncArgs_2: ExchangeRate, resultFuncArgs_3: ExchangeRate, resultFuncArgs_4: ExchangeRate) => {
                    sentAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    toTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    minToTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    swapRate: string;
                    totalNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    totalMaxNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                    adjustedReturn: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    cost: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    includedTxFees: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    } | null;
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | (string & {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    });
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                    l1GasFeesInHexWei?: string | undefined;
                    solanaFeesInLamports?: string | undefined;
                }[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => {
                    sentAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    toTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    minToTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    swapRate: string;
                    totalNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    totalMaxNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                    adjustedReturn: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    cost: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    includedTxFees: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    } | null;
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | (string & {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    });
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                    l1GasFeesInHexWei?: string | undefined;
                    solanaFeesInLamports?: string | undefined;
                }[];
                dependencies: [({ quotes }: BridgeAppState) => ({
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: string | {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & {
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & import("./types.cjs").L1GasFees & import("./types.cjs").SolanaFees)[], ((state: BridgeControllerState & {
                    gasFeeEstimates: GasFeeEstimates;
                } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                    participateInMetaMetrics: boolean;
                } & RemoteFeatureFlagControllerState) => {
                    estimatedBaseFeeInDecGwei: string;
                    maxPriorityFeePerGasInDecGwei: string;
                    maxFeePerGasInDecGwei: string;
                }) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                } & {
                    resultFunc: (resultFuncArgs_0: string, resultFuncArgs_1: string, resultFuncArgs_2: string) => {
                        estimatedBaseFeeInDecGwei: string;
                        maxPriorityFeePerGasInDecGwei: string;
                        maxFeePerGasInDecGwei: string;
                    };
                    memoizedResultFunc: ((resultFuncArgs_0: string, resultFuncArgs_1: string, resultFuncArgs_2: string) => {
                        estimatedBaseFeeInDecGwei: string;
                        maxPriorityFeePerGasInDecGwei: string;
                        maxFeePerGasInDecGwei: string;
                    }) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    };
                    lastResult: () => {
                        estimatedBaseFeeInDecGwei: string;
                        maxPriorityFeePerGasInDecGwei: string;
                        maxFeePerGasInDecGwei: string;
                    };
                    dependencies: [({ gasFeeEstimates }: BridgeAppState) => string, ({ gasFeeEstimates }: BridgeAppState) => string, ({ gasFeeEstimates }: BridgeAppState) => string];
                    recomputations: () => number;
                    resetRecomputations: () => void;
                    dependencyRecomputations: () => number;
                    resetDependencyRecomputations: () => void;
                } & {
                    argsMemoize: typeof import("reselect").weakMapMemoize;
                    memoize: typeof import("reselect").weakMapMemoize;
                }, ((state: BridgeControllerState & {
                    gasFeeEstimates: GasFeeEstimates;
                } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                    participateInMetaMetrics: boolean;
                } & RemoteFeatureFlagControllerState) => ExchangeRate) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                } & {
                    resultFunc: (resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate;
                    memoizedResultFunc: ((resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    };
                    lastResult: () => ExchangeRate;
                    dependencies: [(state: BridgeAppState) => BridgeAppState, ({ quoteRequest: { srcChainId } }: BridgeAppState) => string | number | undefined, ({ quoteRequest: { srcTokenAddress } }: BridgeAppState) => string | undefined];
                    recomputations: () => number;
                    resetRecomputations: () => void;
                    dependencyRecomputations: () => number;
                    resetDependencyRecomputations: () => void;
                } & {
                    argsMemoize: typeof import("reselect").weakMapMemoize;
                    memoize: typeof import("reselect").weakMapMemoize;
                }, ((state: BridgeControllerState & {
                    gasFeeEstimates: GasFeeEstimates;
                } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                    participateInMetaMetrics: boolean;
                } & RemoteFeatureFlagControllerState) => ExchangeRate) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                } & {
                    resultFunc: (resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate;
                    memoizedResultFunc: ((resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    };
                    lastResult: () => ExchangeRate;
                    dependencies: [(state: BridgeAppState) => BridgeAppState, ({ quoteRequest: { destChainId } }: BridgeAppState) => string | number | undefined, ({ quoteRequest: { destTokenAddress } }: BridgeAppState) => string | undefined];
                    recomputations: () => number;
                    resetRecomputations: () => void;
                    dependencyRecomputations: () => number;
                    resetDependencyRecomputations: () => void;
                } & {
                    argsMemoize: typeof import("reselect").weakMapMemoize;
                    memoize: typeof import("reselect").weakMapMemoize;
                }, ((state: BridgeControllerState & {
                    gasFeeEstimates: GasFeeEstimates;
                } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                    participateInMetaMetrics: boolean;
                } & RemoteFeatureFlagControllerState) => ExchangeRate) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                } & {
                    resultFunc: (resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined) => ExchangeRate;
                    memoizedResultFunc: ((resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined) => ExchangeRate) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    };
                    lastResult: () => ExchangeRate;
                    dependencies: [(state: BridgeAppState) => BridgeAppState, ({ quoteRequest: { srcChainId } }: BridgeAppState) => string | number | undefined];
                    recomputations: () => number;
                    resetRecomputations: () => void;
                    dependencyRecomputations: () => number;
                    resetDependencyRecomputations: () => void;
                } & {
                    argsMemoize: typeof import("reselect").weakMapMemoize;
                    memoize: typeof import("reselect").weakMapMemoize;
                }];
                recomputations: () => number;
                resetRecomputations: () => void;
                dependencyRecomputations: () => number;
                resetDependencyRecomputations: () => void;
            } & {
                argsMemoize: typeof import("reselect").weakMapMemoize;
                memoize: typeof import("reselect").weakMapMemoize;
            }, (_: BridgeAppState, { sortOrder }: BridgeQuotesClientParams) => SortOrder];
            recomputations: () => number;
            resetRecomputations: () => void;
            dependencyRecomputations: () => number;
            resetDependencyRecomputations: () => void;
        } & {
            argsMemoize: typeof import("reselect").weakMapMemoize;
            memoize: typeof import("reselect").weakMapMemoize;
        }];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        argsMemoize: typeof import("reselect").weakMapMemoize;
        memoize: typeof import("reselect").weakMapMemoize;
    }, ((state: BridgeControllerState & {
        gasFeeEstimates: GasFeeEstimates;
    } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
        participateInMetaMetrics: boolean;
    } & RemoteFeatureFlagControllerState, params_0: BridgeQuotesClientParams) => ({
        quote: {
            srcChainId: number;
            destChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            requestId: string;
            srcTokenAmount: string;
            destTokenAmount: string;
            minDestTokenAmount: string;
            feeData: {
                metabridge: {
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                };
                txFee?: ({
                    amount: string;
                    asset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                } & {
                    maxPriorityFeePerGas: string;
                    maxFeePerGas: string;
                }) | undefined;
            };
            bridgeId: string;
            bridges: string[];
            steps: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            }[];
            refuel?: {
                action: import(".").ActionTypes;
                protocol: {
                    name: string;
                    displayName?: string | undefined;
                    icon?: string | undefined;
                };
                srcChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                srcAmount: string;
                destAmount: string;
                destChainId?: number | undefined;
            } | undefined;
            gasIncluded?: boolean | undefined;
            gasIncluded7702?: boolean | undefined;
            priceData?: {
                totalFromAmountUsd?: string | undefined;
                totalToAmountUsd?: string | undefined;
                priceImpact?: string | undefined;
                totalFeeAmountUsd?: string | undefined;
            } | undefined;
        };
        estimatedProcessingTimeInSeconds: number;
        trade: string | {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & {
        trade: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        };
        approval?: {
            data: string;
            value: string;
            to: string;
            from: string;
            gasLimit: number | null;
            chainId: number;
            effectiveGas?: number | undefined;
        } | undefined;
    } & QuoteMetadata) | null) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null, resultFuncArgs_1: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null) => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null;
        memoizedResultFunc: ((resultFuncArgs_0: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null, resultFuncArgs_1: ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null) => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null;
        dependencies: [((state: BridgeControllerState & {
            gasFeeEstimates: GasFeeEstimates;
        } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
            participateInMetaMetrics: boolean;
        } & RemoteFeatureFlagControllerState, params_0: BridgeQuotesClientParams) => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & QuoteMetadata)[]) => ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & QuoteMetadata) | null;
            memoizedResultFunc: ((resultFuncArgs_0: ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & QuoteMetadata)[]) => ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & QuoteMetadata) | null) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & QuoteMetadata) | null;
            dependencies: [((state: BridgeControllerState & {
                gasFeeEstimates: GasFeeEstimates;
            } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                participateInMetaMetrics: boolean;
            } & RemoteFeatureFlagControllerState, params_0: BridgeQuotesClientParams) => ({
                quote: {
                    srcChainId: number;
                    destChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    requestId: string;
                    srcTokenAmount: string;
                    destTokenAmount: string;
                    minDestTokenAmount: string;
                    feeData: {
                        metabridge: {
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        };
                        txFee?: ({
                            amount: string;
                            asset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                        } & {
                            maxPriorityFeePerGas: string;
                            maxFeePerGas: string;
                        }) | undefined;
                    };
                    bridgeId: string;
                    bridges: string[];
                    steps: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    }[];
                    refuel?: {
                        action: import(".").ActionTypes;
                        protocol: {
                            name: string;
                            displayName?: string | undefined;
                            icon?: string | undefined;
                        };
                        srcChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        srcAmount: string;
                        destAmount: string;
                        destChainId?: number | undefined;
                    } | undefined;
                    gasIncluded?: boolean | undefined;
                    gasIncluded7702?: boolean | undefined;
                    priceData?: {
                        totalFromAmountUsd?: string | undefined;
                        totalToAmountUsd?: string | undefined;
                        priceImpact?: string | undefined;
                        totalFeeAmountUsd?: string | undefined;
                    } | undefined;
                };
                estimatedProcessingTimeInSeconds: number;
                trade: string | {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & {
                trade: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                };
                approval?: {
                    data: string;
                    value: string;
                    to: string;
                    from: string;
                    gasLimit: number | null;
                    chainId: number;
                    effectiveGas?: number | undefined;
                } | undefined;
            } & QuoteMetadata)[]) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            } & {
                resultFunc: (resultFuncArgs_0: {
                    sentAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    toTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    minToTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    swapRate: string;
                    totalNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    totalMaxNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                    adjustedReturn: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    cost: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    includedTxFees: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    } | null;
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | (string & {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    });
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                    l1GasFeesInHexWei?: string | undefined;
                    solanaFeesInLamports?: string | undefined;
                }[], resultFuncArgs_1: SortOrder) => ({
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: string | {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & {
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & QuoteMetadata)[];
                memoizedResultFunc: ((resultFuncArgs_0: {
                    sentAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    toTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    minToTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    swapRate: string;
                    totalNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    totalMaxNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                    adjustedReturn: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    cost: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    includedTxFees: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    } | null;
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | (string & {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    });
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                    l1GasFeesInHexWei?: string | undefined;
                    solanaFeesInLamports?: string | undefined;
                }[], resultFuncArgs_1: SortOrder) => ({
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: string | {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & {
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & QuoteMetadata)[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                };
                lastResult: () => ({
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: string | {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & {
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    };
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                } & QuoteMetadata)[];
                dependencies: [((state: BridgeControllerState & {
                    gasFeeEstimates: GasFeeEstimates;
                } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                    participateInMetaMetrics: boolean;
                } & RemoteFeatureFlagControllerState) => {
                    sentAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    toTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    minToTokenAmount: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    swapRate: string;
                    totalNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    totalMaxNetworkFee: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                    adjustedReturn: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    cost: {
                        valueInCurrency: string | null;
                        usd: string | null;
                    };
                    includedTxFees: {
                        amount: string;
                        valueInCurrency: string | null;
                        usd: string | null;
                    } | null;
                    quote: {
                        srcChainId: number;
                        destChainId: number;
                        srcAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        destAsset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                        requestId: string;
                        srcTokenAmount: string;
                        destTokenAmount: string;
                        minDestTokenAmount: string;
                        feeData: {
                            metabridge: {
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            };
                            txFee?: ({
                                amount: string;
                                asset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                            } & {
                                maxPriorityFeePerGas: string;
                                maxFeePerGas: string;
                            }) | undefined;
                        };
                        bridgeId: string;
                        bridges: string[];
                        steps: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        }[];
                        refuel?: {
                            action: import(".").ActionTypes;
                            protocol: {
                                name: string;
                                displayName?: string | undefined;
                                icon?: string | undefined;
                            };
                            srcChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            srcAmount: string;
                            destAmount: string;
                            destChainId?: number | undefined;
                        } | undefined;
                        gasIncluded?: boolean | undefined;
                        gasIncluded7702?: boolean | undefined;
                        priceData?: {
                            totalFromAmountUsd?: string | undefined;
                            totalToAmountUsd?: string | undefined;
                            priceImpact?: string | undefined;
                            totalFeeAmountUsd?: string | undefined;
                        } | undefined;
                    };
                    estimatedProcessingTimeInSeconds: number;
                    trade: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | (string & {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    });
                    approval?: {
                        data: string;
                        value: string;
                        to: string;
                        from: string;
                        gasLimit: number | null;
                        chainId: number;
                        effectiveGas?: number | undefined;
                    } | undefined;
                    l1GasFeesInHexWei?: string | undefined;
                    solanaFeesInLamports?: string | undefined;
                }[]) & {
                    clearCache: () => void;
                    resultsCount: () => number;
                    resetResultsCount: () => void;
                } & {
                    resultFunc: (resultFuncArgs_0: ({
                        quote: {
                            srcChainId: number;
                            destChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            requestId: string;
                            srcTokenAmount: string;
                            destTokenAmount: string;
                            minDestTokenAmount: string;
                            feeData: {
                                metabridge: {
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                };
                                txFee?: ({
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                } & {
                                    maxPriorityFeePerGas: string;
                                    maxFeePerGas: string;
                                }) | undefined;
                            };
                            bridgeId: string;
                            bridges: string[];
                            steps: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            }[];
                            refuel?: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            } | undefined;
                            gasIncluded?: boolean | undefined;
                            gasIncluded7702?: boolean | undefined;
                            priceData?: {
                                totalFromAmountUsd?: string | undefined;
                                totalToAmountUsd?: string | undefined;
                                priceImpact?: string | undefined;
                                totalFeeAmountUsd?: string | undefined;
                            } | undefined;
                        };
                        estimatedProcessingTimeInSeconds: number;
                        trade: string | {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        };
                        approval?: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | undefined;
                    } & {
                        trade: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        };
                        approval?: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | undefined;
                    } & import("./types.cjs").L1GasFees & import("./types.cjs").SolanaFees)[], resultFuncArgs_1: {
                        estimatedBaseFeeInDecGwei: string;
                        maxPriorityFeePerGasInDecGwei: string;
                        maxFeePerGasInDecGwei: string;
                    }, resultFuncArgs_2: ExchangeRate, resultFuncArgs_3: ExchangeRate, resultFuncArgs_4: ExchangeRate) => {
                        sentAmount: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        toTokenAmount: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        minToTokenAmount: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        swapRate: string;
                        totalNetworkFee: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        totalMaxNetworkFee: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                        adjustedReturn: {
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        cost: {
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        includedTxFees: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        } | null;
                        quote: {
                            srcChainId: number;
                            destChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            requestId: string;
                            srcTokenAmount: string;
                            destTokenAmount: string;
                            minDestTokenAmount: string;
                            feeData: {
                                metabridge: {
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                };
                                txFee?: ({
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                } & {
                                    maxPriorityFeePerGas: string;
                                    maxFeePerGas: string;
                                }) | undefined;
                            };
                            bridgeId: string;
                            bridges: string[];
                            steps: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            }[];
                            refuel?: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            } | undefined;
                            gasIncluded?: boolean | undefined;
                            gasIncluded7702?: boolean | undefined;
                            priceData?: {
                                totalFromAmountUsd?: string | undefined;
                                totalToAmountUsd?: string | undefined;
                                priceImpact?: string | undefined;
                                totalFeeAmountUsd?: string | undefined;
                            } | undefined;
                        };
                        estimatedProcessingTimeInSeconds: number;
                        trade: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | (string & {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        });
                        approval?: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | undefined;
                        l1GasFeesInHexWei?: string | undefined;
                        solanaFeesInLamports?: string | undefined;
                    }[];
                    memoizedResultFunc: ((resultFuncArgs_0: ({
                        quote: {
                            srcChainId: number;
                            destChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            requestId: string;
                            srcTokenAmount: string;
                            destTokenAmount: string;
                            minDestTokenAmount: string;
                            feeData: {
                                metabridge: {
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                };
                                txFee?: ({
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                } & {
                                    maxPriorityFeePerGas: string;
                                    maxFeePerGas: string;
                                }) | undefined;
                            };
                            bridgeId: string;
                            bridges: string[];
                            steps: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            }[];
                            refuel?: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            } | undefined;
                            gasIncluded?: boolean | undefined;
                            gasIncluded7702?: boolean | undefined;
                            priceData?: {
                                totalFromAmountUsd?: string | undefined;
                                totalToAmountUsd?: string | undefined;
                                priceImpact?: string | undefined;
                                totalFeeAmountUsd?: string | undefined;
                            } | undefined;
                        };
                        estimatedProcessingTimeInSeconds: number;
                        trade: string | {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        };
                        approval?: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | undefined;
                    } & {
                        trade: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        };
                        approval?: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | undefined;
                    } & import("./types.cjs").L1GasFees & import("./types.cjs").SolanaFees)[], resultFuncArgs_1: {
                        estimatedBaseFeeInDecGwei: string;
                        maxPriorityFeePerGasInDecGwei: string;
                        maxFeePerGasInDecGwei: string;
                    }, resultFuncArgs_2: ExchangeRate, resultFuncArgs_3: ExchangeRate, resultFuncArgs_4: ExchangeRate) => {
                        sentAmount: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        toTokenAmount: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        minToTokenAmount: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        swapRate: string;
                        totalNetworkFee: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        totalMaxNetworkFee: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                        adjustedReturn: {
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        cost: {
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        includedTxFees: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        } | null;
                        quote: {
                            srcChainId: number;
                            destChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            requestId: string;
                            srcTokenAmount: string;
                            destTokenAmount: string;
                            minDestTokenAmount: string;
                            feeData: {
                                metabridge: {
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                };
                                txFee?: ({
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                } & {
                                    maxPriorityFeePerGas: string;
                                    maxFeePerGas: string;
                                }) | undefined;
                            };
                            bridgeId: string;
                            bridges: string[];
                            steps: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            }[];
                            refuel?: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            } | undefined;
                            gasIncluded?: boolean | undefined;
                            gasIncluded7702?: boolean | undefined;
                            priceData?: {
                                totalFromAmountUsd?: string | undefined;
                                totalToAmountUsd?: string | undefined;
                                priceImpact?: string | undefined;
                                totalFeeAmountUsd?: string | undefined;
                            } | undefined;
                        };
                        estimatedProcessingTimeInSeconds: number;
                        trade: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | (string & {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        });
                        approval?: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | undefined;
                        l1GasFeesInHexWei?: string | undefined;
                        solanaFeesInLamports?: string | undefined;
                    }[]) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    };
                    lastResult: () => {
                        sentAmount: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        toTokenAmount: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        minToTokenAmount: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        swapRate: string;
                        totalNetworkFee: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        totalMaxNetworkFee: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        gasFee: Record<"max" | "total" | "effective", import("./types.cjs").TokenAmountValues>;
                        adjustedReturn: {
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        cost: {
                            valueInCurrency: string | null;
                            usd: string | null;
                        };
                        includedTxFees: {
                            amount: string;
                            valueInCurrency: string | null;
                            usd: string | null;
                        } | null;
                        quote: {
                            srcChainId: number;
                            destChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            requestId: string;
                            srcTokenAmount: string;
                            destTokenAmount: string;
                            minDestTokenAmount: string;
                            feeData: {
                                metabridge: {
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                };
                                txFee?: ({
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                } & {
                                    maxPriorityFeePerGas: string;
                                    maxFeePerGas: string;
                                }) | undefined;
                            };
                            bridgeId: string;
                            bridges: string[];
                            steps: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            }[];
                            refuel?: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            } | undefined;
                            gasIncluded?: boolean | undefined;
                            gasIncluded7702?: boolean | undefined;
                            priceData?: {
                                totalFromAmountUsd?: string | undefined;
                                totalToAmountUsd?: string | undefined;
                                priceImpact?: string | undefined;
                                totalFeeAmountUsd?: string | undefined;
                            } | undefined;
                        };
                        estimatedProcessingTimeInSeconds: number;
                        trade: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | (string & {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        });
                        approval?: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | undefined;
                        l1GasFeesInHexWei?: string | undefined;
                        solanaFeesInLamports?: string | undefined;
                    }[];
                    dependencies: [({ quotes }: BridgeAppState) => ({
                        quote: {
                            srcChainId: number;
                            destChainId: number;
                            srcAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            destAsset: {
                                symbol: string;
                                address: string;
                                name: string;
                                chainId: number;
                                decimals: number;
                                assetId: `${string}:${string}/${string}:${string}`;
                                iconUrl?: string | null | undefined;
                                icon?: string | null | undefined;
                            };
                            requestId: string;
                            srcTokenAmount: string;
                            destTokenAmount: string;
                            minDestTokenAmount: string;
                            feeData: {
                                metabridge: {
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                };
                                txFee?: ({
                                    amount: string;
                                    asset: {
                                        symbol: string;
                                        address: string;
                                        name: string;
                                        chainId: number;
                                        decimals: number;
                                        assetId: `${string}:${string}/${string}:${string}`;
                                        iconUrl?: string | null | undefined;
                                        icon?: string | null | undefined;
                                    };
                                } & {
                                    maxPriorityFeePerGas: string;
                                    maxFeePerGas: string;
                                }) | undefined;
                            };
                            bridgeId: string;
                            bridges: string[];
                            steps: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            }[];
                            refuel?: {
                                action: import(".").ActionTypes;
                                protocol: {
                                    name: string;
                                    displayName?: string | undefined;
                                    icon?: string | undefined;
                                };
                                srcChainId: number;
                                srcAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                destAsset: {
                                    symbol: string;
                                    address: string;
                                    name: string;
                                    chainId: number;
                                    decimals: number;
                                    assetId: `${string}:${string}/${string}:${string}`;
                                    iconUrl?: string | null | undefined;
                                    icon?: string | null | undefined;
                                };
                                srcAmount: string;
                                destAmount: string;
                                destChainId?: number | undefined;
                            } | undefined;
                            gasIncluded?: boolean | undefined;
                            gasIncluded7702?: boolean | undefined;
                            priceData?: {
                                totalFromAmountUsd?: string | undefined;
                                totalToAmountUsd?: string | undefined;
                                priceImpact?: string | undefined;
                                totalFeeAmountUsd?: string | undefined;
                            } | undefined;
                        };
                        estimatedProcessingTimeInSeconds: number;
                        trade: string | {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        };
                        approval?: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | undefined;
                    } & {
                        trade: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        };
                        approval?: {
                            data: string;
                            value: string;
                            to: string;
                            from: string;
                            gasLimit: number | null;
                            chainId: number;
                            effectiveGas?: number | undefined;
                        } | undefined;
                    } & import("./types.cjs").L1GasFees & import("./types.cjs").SolanaFees)[], ((state: BridgeControllerState & {
                        gasFeeEstimates: GasFeeEstimates;
                    } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                        participateInMetaMetrics: boolean;
                    } & RemoteFeatureFlagControllerState) => {
                        estimatedBaseFeeInDecGwei: string;
                        maxPriorityFeePerGasInDecGwei: string;
                        maxFeePerGasInDecGwei: string;
                    }) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    } & {
                        resultFunc: (resultFuncArgs_0: string, resultFuncArgs_1: string, resultFuncArgs_2: string) => {
                            estimatedBaseFeeInDecGwei: string;
                            maxPriorityFeePerGasInDecGwei: string;
                            maxFeePerGasInDecGwei: string;
                        };
                        memoizedResultFunc: ((resultFuncArgs_0: string, resultFuncArgs_1: string, resultFuncArgs_2: string) => {
                            estimatedBaseFeeInDecGwei: string;
                            maxPriorityFeePerGasInDecGwei: string;
                            maxFeePerGasInDecGwei: string;
                        }) & {
                            clearCache: () => void;
                            resultsCount: () => number;
                            resetResultsCount: () => void;
                        };
                        lastResult: () => {
                            estimatedBaseFeeInDecGwei: string;
                            maxPriorityFeePerGasInDecGwei: string;
                            maxFeePerGasInDecGwei: string;
                        };
                        dependencies: [({ gasFeeEstimates }: BridgeAppState) => string, ({ gasFeeEstimates }: BridgeAppState) => string, ({ gasFeeEstimates }: BridgeAppState) => string];
                        recomputations: () => number;
                        resetRecomputations: () => void;
                        dependencyRecomputations: () => number;
                        resetDependencyRecomputations: () => void;
                    } & {
                        argsMemoize: typeof import("reselect").weakMapMemoize;
                        memoize: typeof import("reselect").weakMapMemoize;
                    }, ((state: BridgeControllerState & {
                        gasFeeEstimates: GasFeeEstimates;
                    } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                        participateInMetaMetrics: boolean;
                    } & RemoteFeatureFlagControllerState) => ExchangeRate) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    } & {
                        resultFunc: (resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate;
                        memoizedResultFunc: ((resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate) & {
                            clearCache: () => void;
                            resultsCount: () => number;
                            resetResultsCount: () => void;
                        };
                        lastResult: () => ExchangeRate;
                        dependencies: [(state: BridgeAppState) => BridgeAppState, ({ quoteRequest: { srcChainId } }: BridgeAppState) => string | number | undefined, ({ quoteRequest: { srcTokenAddress } }: BridgeAppState) => string | undefined];
                        recomputations: () => number;
                        resetRecomputations: () => void;
                        dependencyRecomputations: () => number;
                        resetDependencyRecomputations: () => void;
                    } & {
                        argsMemoize: typeof import("reselect").weakMapMemoize;
                        memoize: typeof import("reselect").weakMapMemoize;
                    }, ((state: BridgeControllerState & {
                        gasFeeEstimates: GasFeeEstimates;
                    } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                        participateInMetaMetrics: boolean;
                    } & RemoteFeatureFlagControllerState) => ExchangeRate) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    } & {
                        resultFunc: (resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate;
                        memoizedResultFunc: ((resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined, resultFuncArgs_2: string | undefined) => ExchangeRate) & {
                            clearCache: () => void;
                            resultsCount: () => number;
                            resetResultsCount: () => void;
                        };
                        lastResult: () => ExchangeRate;
                        dependencies: [(state: BridgeAppState) => BridgeAppState, ({ quoteRequest: { destChainId } }: BridgeAppState) => string | number | undefined, ({ quoteRequest: { destTokenAddress } }: BridgeAppState) => string | undefined];
                        recomputations: () => number;
                        resetRecomputations: () => void;
                        dependencyRecomputations: () => number;
                        resetDependencyRecomputations: () => void;
                    } & {
                        argsMemoize: typeof import("reselect").weakMapMemoize;
                        memoize: typeof import("reselect").weakMapMemoize;
                    }, ((state: BridgeControllerState & {
                        gasFeeEstimates: GasFeeEstimates;
                    } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
                        participateInMetaMetrics: boolean;
                    } & RemoteFeatureFlagControllerState) => ExchangeRate) & {
                        clearCache: () => void;
                        resultsCount: () => number;
                        resetResultsCount: () => void;
                    } & {
                        resultFunc: (resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined) => ExchangeRate;
                        memoizedResultFunc: ((resultFuncArgs_0: BridgeAppState, resultFuncArgs_1: string | number | undefined) => ExchangeRate) & {
                            clearCache: () => void;
                            resultsCount: () => number;
                            resetResultsCount: () => void;
                        };
                        lastResult: () => ExchangeRate;
                        dependencies: [(state: BridgeAppState) => BridgeAppState, ({ quoteRequest: { srcChainId } }: BridgeAppState) => string | number | undefined];
                        recomputations: () => number;
                        resetRecomputations: () => void;
                        dependencyRecomputations: () => number;
                        resetDependencyRecomputations: () => void;
                    } & {
                        argsMemoize: typeof import("reselect").weakMapMemoize;
                        memoize: typeof import("reselect").weakMapMemoize;
                    }];
                    recomputations: () => number;
                    resetRecomputations: () => void;
                    dependencyRecomputations: () => number;
                    resetDependencyRecomputations: () => void;
                } & {
                    argsMemoize: typeof import("reselect").weakMapMemoize;
                    memoize: typeof import("reselect").weakMapMemoize;
                }, (_: BridgeAppState, { sortOrder }: BridgeQuotesClientParams) => SortOrder];
                recomputations: () => number;
                resetRecomputations: () => void;
                dependencyRecomputations: () => number;
                resetDependencyRecomputations: () => void;
            } & {
                argsMemoize: typeof import("reselect").weakMapMemoize;
                memoize: typeof import("reselect").weakMapMemoize;
            }];
            recomputations: () => number;
            resetRecomputations: () => void;
            dependencyRecomputations: () => number;
            resetDependencyRecomputations: () => void;
        } & {
            argsMemoize: typeof import("reselect").weakMapMemoize;
            memoize: typeof import("reselect").weakMapMemoize;
        }, (_: BridgeAppState, { selectedQuote }: BridgeQuotesClientParams) => ({
            quote: {
                srcChainId: number;
                destChainId: number;
                srcAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                destAsset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
                requestId: string;
                srcTokenAmount: string;
                destTokenAmount: string;
                minDestTokenAmount: string;
                feeData: {
                    metabridge: {
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    };
                    txFee?: ({
                        amount: string;
                        asset: {
                            symbol: string;
                            address: string;
                            name: string;
                            chainId: number;
                            decimals: number;
                            assetId: `${string}:${string}/${string}:${string}`;
                            iconUrl?: string | null | undefined;
                            icon?: string | null | undefined;
                        };
                    } & {
                        maxPriorityFeePerGas: string;
                        maxFeePerGas: string;
                    }) | undefined;
                };
                bridgeId: string;
                bridges: string[];
                steps: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                }[];
                refuel?: {
                    action: import(".").ActionTypes;
                    protocol: {
                        name: string;
                        displayName?: string | undefined;
                        icon?: string | undefined;
                    };
                    srcChainId: number;
                    srcAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    destAsset: {
                        symbol: string;
                        address: string;
                        name: string;
                        chainId: number;
                        decimals: number;
                        assetId: `${string}:${string}/${string}:${string}`;
                        iconUrl?: string | null | undefined;
                        icon?: string | null | undefined;
                    };
                    srcAmount: string;
                    destAmount: string;
                    destChainId?: number | undefined;
                } | undefined;
                gasIncluded?: boolean | undefined;
                gasIncluded7702?: boolean | undefined;
                priceData?: {
                    totalFromAmountUsd?: string | undefined;
                    totalToAmountUsd?: string | undefined;
                    priceImpact?: string | undefined;
                    totalFeeAmountUsd?: string | undefined;
                } | undefined;
            };
            estimatedProcessingTimeInSeconds: number;
            trade: string | {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & {
            trade: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            };
            approval?: {
                data: string;
                value: string;
                to: string;
                from: string;
                gasLimit: number | null;
                chainId: number;
                effectiveGas?: number | undefined;
            } | undefined;
        } & QuoteMetadata) | null];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        argsMemoize: typeof import("reselect").weakMapMemoize;
        memoize: typeof import("reselect").weakMapMemoize;
    }, (state: BridgeAppState) => number | null, (state: BridgeAppState) => boolean, (state: BridgeAppState) => number | null, ((state: RemoteFeatureFlagControllerState & BridgeControllerState & {
        gasFeeEstimates: GasFeeEstimates;
    } & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
        participateInMetaMetrics: boolean;
    }) => boolean) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: {
            support: boolean;
            chains: Record<string, {
                isActiveSrc: boolean;
                isActiveDest: boolean;
                refreshRate?: number | undefined;
                topAssets?: string[] | undefined;
                stablecoins?: string[] | undefined;
                isUnifiedUIEnabled?: boolean | undefined;
                isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                isGaslessSwapEnabled?: boolean | undefined;
                noFeeAssets?: string[] | undefined;
            }>;
            refreshRate: number;
            minimumVersion: string;
            maxRefreshCount: number;
            priceImpactThreshold?: {
                normal: number;
                gasless: number;
            } | undefined;
            quoteRequestOverrides?: Record<import(".").FeatureId, {
                aggIds?: string[] | undefined;
                bridgeIds?: string[] | undefined;
                noFee?: boolean | undefined;
            } | undefined> | undefined;
        }, resultFuncArgs_1: boolean | undefined, resultFuncArgs_2: number) => boolean;
        memoizedResultFunc: ((resultFuncArgs_0: {
            support: boolean;
            chains: Record<string, {
                isActiveSrc: boolean;
                isActiveDest: boolean;
                refreshRate?: number | undefined;
                topAssets?: string[] | undefined;
                stablecoins?: string[] | undefined;
                isUnifiedUIEnabled?: boolean | undefined;
                isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                isGaslessSwapEnabled?: boolean | undefined;
                noFeeAssets?: string[] | undefined;
            }>;
            refreshRate: number;
            minimumVersion: string;
            maxRefreshCount: number;
            priceImpactThreshold?: {
                normal: number;
                gasless: number;
            } | undefined;
            quoteRequestOverrides?: Record<import(".").FeatureId, {
                aggIds?: string[] | undefined;
                bridgeIds?: string[] | undefined;
                noFee?: boolean | undefined;
            } | undefined> | undefined;
        }, resultFuncArgs_1: boolean | undefined, resultFuncArgs_2: number) => boolean) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => boolean;
        dependencies: [((state: RemoteFeatureFlagControllerState) => {
            support: boolean;
            chains: Record<string, {
                isActiveSrc: boolean;
                isActiveDest: boolean;
                refreshRate?: number | undefined;
                topAssets?: string[] | undefined;
                stablecoins?: string[] | undefined;
                isUnifiedUIEnabled?: boolean | undefined;
                isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                isGaslessSwapEnabled?: boolean | undefined;
                noFeeAssets?: string[] | undefined;
            }>;
            refreshRate: number;
            minimumVersion: string;
            maxRefreshCount: number;
            priceImpactThreshold?: {
                normal: number;
                gasless: number;
            } | undefined;
            quoteRequestOverrides?: Record<import(".").FeatureId, {
                aggIds?: string[] | undefined;
                bridgeIds?: string[] | undefined;
                noFee?: boolean | undefined;
            } | undefined> | undefined;
        }) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        } & {
            resultFunc: (resultFuncArgs_0: any) => {
                support: boolean;
                chains: Record<string, {
                    isActiveSrc: boolean;
                    isActiveDest: boolean;
                    refreshRate?: number | undefined;
                    topAssets?: string[] | undefined;
                    stablecoins?: string[] | undefined;
                    isUnifiedUIEnabled?: boolean | undefined;
                    isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                    isGaslessSwapEnabled?: boolean | undefined;
                    noFeeAssets?: string[] | undefined;
                }>;
                refreshRate: number;
                minimumVersion: string;
                maxRefreshCount: number;
                priceImpactThreshold?: {
                    normal: number;
                    gasless: number;
                } | undefined;
                quoteRequestOverrides?: Record<import(".").FeatureId, {
                    aggIds?: string[] | undefined;
                    bridgeIds?: string[] | undefined;
                    noFee?: boolean | undefined;
                } | undefined> | undefined;
            };
            memoizedResultFunc: ((resultFuncArgs_0: any) => {
                support: boolean;
                chains: Record<string, {
                    isActiveSrc: boolean;
                    isActiveDest: boolean;
                    refreshRate?: number | undefined;
                    topAssets?: string[] | undefined;
                    stablecoins?: string[] | undefined;
                    isUnifiedUIEnabled?: boolean | undefined;
                    isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                    isGaslessSwapEnabled?: boolean | undefined;
                    noFeeAssets?: string[] | undefined;
                }>;
                refreshRate: number;
                minimumVersion: string;
                maxRefreshCount: number;
                priceImpactThreshold?: {
                    normal: number;
                    gasless: number;
                } | undefined;
                quoteRequestOverrides?: Record<import(".").FeatureId, {
                    aggIds?: string[] | undefined;
                    bridgeIds?: string[] | undefined;
                    noFee?: boolean | undefined;
                } | undefined> | undefined;
            }) & {
                clearCache: () => void;
                resultsCount: () => number;
                resetResultsCount: () => void;
            };
            lastResult: () => {
                support: boolean;
                chains: Record<string, {
                    isActiveSrc: boolean;
                    isActiveDest: boolean;
                    refreshRate?: number | undefined;
                    topAssets?: string[] | undefined;
                    stablecoins?: string[] | undefined;
                    isUnifiedUIEnabled?: boolean | undefined;
                    isSingleSwapBridgeButtonEnabled?: boolean | undefined;
                    isGaslessSwapEnabled?: boolean | undefined;
                    noFeeAssets?: string[] | undefined;
                }>;
                refreshRate: number;
                minimumVersion: string;
                maxRefreshCount: number;
                priceImpactThreshold?: {
                    normal: number;
                    gasless: number;
                } | undefined;
                quoteRequestOverrides?: Record<import(".").FeatureId, {
                    aggIds?: string[] | undefined;
                    bridgeIds?: string[] | undefined;
                    noFee?: boolean | undefined;
                } | undefined> | undefined;
            };
            dependencies: [(state: RemoteFeatureFlagControllerState) => unknown];
            recomputations: () => number;
            resetRecomputations: () => void;
            dependencyRecomputations: () => number;
            resetDependencyRecomputations: () => void;
        } & {
            argsMemoize: typeof import("reselect").weakMapMemoize;
            memoize: typeof import("reselect").weakMapMemoize;
        }, (state: BridgeAppState) => boolean | undefined, (state: BridgeAppState) => number];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        argsMemoize: typeof import("reselect").weakMapMemoize;
        memoize: typeof import("reselect").weakMapMemoize;
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    argsMemoize: typeof import("reselect").weakMapMemoize;
    memoize: typeof import("reselect").weakMapMemoize;
};
export declare const selectMinimumBalanceForRentExemptionInSOL: (state: BridgeAppState) => string;
export declare const selectDefaultSlippagePercentage: ((state: BridgeControllerState & {
    gasFeeEstimates: GasFeeEstimates;
} & MultichainAssetsRatesControllerState & TokenRatesControllerState & CurrencyRateState & Pick<BridgeControllerState, "assetExchangeRates"> & {
    participateInMetaMetrics: boolean;
} & RemoteFeatureFlagControllerState, slippageParams: Partial<Pick<GenericQuoteRequest, "srcChainId" | "destChainId" | "srcTokenAddress" | "destTokenAddress">>) => 2 | 0.5 | undefined) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: Record<string, {
        isActiveSrc: boolean;
        isActiveDest: boolean;
        refreshRate?: number | undefined;
        topAssets?: string[] | undefined;
        stablecoins?: string[] | undefined;
        isUnifiedUIEnabled?: boolean | undefined;
        isSingleSwapBridgeButtonEnabled?: boolean | undefined;
        isGaslessSwapEnabled?: boolean | undefined;
        noFeeAssets?: string[] | undefined;
    }>, resultFuncArgs_1: string | undefined, resultFuncArgs_2: string | undefined, resultFuncArgs_3: `${string}:${string}` | undefined, resultFuncArgs_4: `${string}:${string}` | undefined) => 2 | 0.5 | undefined;
    memoizedResultFunc: ((resultFuncArgs_0: Record<string, {
        isActiveSrc: boolean;
        isActiveDest: boolean;
        refreshRate?: number | undefined;
        topAssets?: string[] | undefined;
        stablecoins?: string[] | undefined;
        isUnifiedUIEnabled?: boolean | undefined;
        isSingleSwapBridgeButtonEnabled?: boolean | undefined;
        isGaslessSwapEnabled?: boolean | undefined;
        noFeeAssets?: string[] | undefined;
    }>, resultFuncArgs_1: string | undefined, resultFuncArgs_2: string | undefined, resultFuncArgs_3: `${string}:${string}` | undefined, resultFuncArgs_4: `${string}:${string}` | undefined) => 2 | 0.5 | undefined) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => 2 | 0.5 | undefined;
    dependencies: [(state: BridgeAppState) => Record<string, {
        isActiveSrc: boolean;
        isActiveDest: boolean;
        refreshRate?: number | undefined;
        topAssets?: string[] | undefined;
        stablecoins?: string[] | undefined;
        isUnifiedUIEnabled?: boolean | undefined;
        isSingleSwapBridgeButtonEnabled?: boolean | undefined;
        isGaslessSwapEnabled?: boolean | undefined;
        noFeeAssets?: string[] | undefined;
    }>, (_: BridgeAppState, slippageParams: Parameters<typeof getDefaultSlippagePercentage>[0]) => string | undefined, (_: BridgeAppState, slippageParams: Parameters<typeof getDefaultSlippagePercentage>[0]) => string | undefined, (_: BridgeAppState, slippageParams: Parameters<typeof getDefaultSlippagePercentage>[0]) => `${string}:${string}` | undefined, (_: BridgeAppState, slippageParams: Parameters<typeof getDefaultSlippagePercentage>[0]) => `${string}:${string}` | undefined];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    argsMemoize: typeof import("reselect").weakMapMemoize;
    memoize: typeof import("reselect").weakMapMemoize;
};
export {};
//# sourceMappingURL=selectors.d.cts.map