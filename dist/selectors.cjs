"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.selectDefaultSlippagePercentage = exports.selectMinimumBalanceForRentExemptionInSOL = exports.selectBridgeQuotes = exports.selectIsQuoteExpired = exports.selectIsAssetExchangeRateInState = exports.selectExchangeRateByChainIdAndAddress = exports.selectBridgeFeatureFlags = void 0;
const constants_1 = require("@ethersproject/constants");
const utils_1 = require("@metamask/utils");
const bignumber_js_1 = require("bignumber.js");
const lodash_1 = require("lodash");
const reselect_1 = require("reselect");
const bridge_1 = require("./constants/bridge.cjs");
const types_1 = require("./types.cjs");
const bridge_2 = require("./utils/bridge.cjs");
const caip_formatters_1 = require("./utils/caip-formatters.cjs");
const feature_flags_1 = require("./utils/feature-flags.cjs");
const quote_1 = require("./utils/quote.cjs");
const slippage_1 = require("./utils/slippage.cjs");
/**
 * Creates a structured selector for the bridge controller
 */
const createStructuredBridgeSelector = reselect_1.createStructuredSelector.withTypes();
/**
 * Creates a typed selector for the bridge controller
 */
const createBridgeSelector = reselect_1.createSelector.withTypes();
const createFeatureFlagsSelector = reselect_1.createSelector.withTypes();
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
exports.selectBridgeFeatureFlags = createFeatureFlagsSelector([(state) => state.remoteFeatureFlags.bridgeConfig], (bridgeConfig) => (0, feature_flags_1.processFeatureFlags)(bridgeConfig));
const getExchangeRateByChainIdAndAddress = (exchangeRateSources, chainId, address) => {
    if (!chainId || !address) {
        return {};
    }
    // TODO return usd exchange rate if user has opted into metrics
    const assetId = (0, caip_formatters_1.formatAddressToAssetId)(address, chainId);
    if (!assetId) {
        return {};
    }
    const { assetExchangeRates, currencyRates, marketData, conversionRates } = exchangeRateSources;
    // If the asset exchange rate is available in the bridge controller, use it
    // This is defined if the token's rate is not available from the assets controllers
    const bridgeControllerRate = assetExchangeRates?.[assetId] ??
        assetExchangeRates?.[assetId.toLowerCase()];
    if (bridgeControllerRate?.exchangeRate) {
        return bridgeControllerRate;
    }
    // If the chain is a Solana chain, use the conversion rate from the multichain assets controller
    if ((0, bridge_2.isSolanaChainId)(chainId)) {
        const multichainAssetExchangeRate = conversionRates?.[assetId];
        if (multichainAssetExchangeRate) {
            return {
                exchangeRate: multichainAssetExchangeRate.rate,
                usdExchangeRate: undefined,
            };
        }
        return {};
    }
    // If the chain is an EVM chain, use the conversion rate from the currency rates controller
    if ((0, bridge_2.isNativeAddress)(address)) {
        const { symbol } = (0, bridge_2.getNativeAssetForChainId)(chainId);
        const evmNativeExchangeRate = currencyRates?.[symbol];
        if (evmNativeExchangeRate) {
            return {
                exchangeRate: evmNativeExchangeRate?.conversionRate?.toString(),
                usdExchangeRate: evmNativeExchangeRate?.usdConversionRate?.toString(),
            };
        }
        return {};
    }
    // If the chain is an EVM chain and the asset is not the native asset, use the conversion rate from the token rates controller
    const evmTokenExchangeRates = marketData?.[(0, caip_formatters_1.formatChainIdToHex)(chainId)];
    const evmTokenExchangeRateForAddress = (0, utils_1.isStrictHexString)(address)
        ? evmTokenExchangeRates?.[address]
        : null;
    const nativeCurrencyRate = evmTokenExchangeRateForAddress
        ? currencyRates[evmTokenExchangeRateForAddress?.currency]
        : undefined;
    if (evmTokenExchangeRateForAddress && nativeCurrencyRate) {
        return {
            exchangeRate: new bignumber_js_1.BigNumber(evmTokenExchangeRateForAddress.price)
                .multipliedBy(nativeCurrencyRate.conversionRate ?? 0)
                .toString(),
            usdExchangeRate: new bignumber_js_1.BigNumber(evmTokenExchangeRateForAddress.price)
                .multipliedBy(nativeCurrencyRate.usdConversionRate ?? 0)
                .toString(),
        };
    }
    return {};
};
/**
 * Selects the asset exchange rate for a given chain and address
 *
 * @param state The state of the bridge controller and its dependency controllers
 * @param chainId The chain ID of the asset
 * @param address The address of the asset
 * @returns The asset exchange rate for the given chain and address
 */
const selectExchangeRateByChainIdAndAddress = (state, chainId, address) => {
    return getExchangeRateByChainIdAndAddress(state, chainId, address);
};
exports.selectExchangeRateByChainIdAndAddress = selectExchangeRateByChainIdAndAddress;
/**
 * Checks whether an exchange rate is available for a given chain and address
 *
 * @param params The parameters to pass to {@link getExchangeRateByChainIdAndAddress}
 * @returns Whether an exchange rate is available for the given chain and address
 */
const selectIsAssetExchangeRateInState = (...params) => Boolean(getExchangeRateByChainIdAndAddress(...params)?.exchangeRate) &&
    Boolean(getExchangeRateByChainIdAndAddress(...params)?.usdExchangeRate);
exports.selectIsAssetExchangeRateInState = selectIsAssetExchangeRateInState;
/**
 * Selects the gas fee estimates from the gas fee controller. All potential networks
 * support EIP1559 gas fees so assume that gasFeeEstimates is of type GasFeeEstimates
 *
 * @returns The gas fee estimates in decGWEI
 */
const selectBridgeFeesPerGas = createStructuredBridgeSelector({
    estimatedBaseFeeInDecGwei: ({ gasFeeEstimates }) => gasFeeEstimates?.estimatedBaseFee,
    maxPriorityFeePerGasInDecGwei: ({ gasFeeEstimates }) => gasFeeEstimates?.[bridge_1.BRIDGE_PREFERRED_GAS_ESTIMATE]
        ?.suggestedMaxPriorityFeePerGas,
    maxFeePerGasInDecGwei: ({ gasFeeEstimates }) => gasFeeEstimates?.high?.suggestedMaxFeePerGas,
});
// Selects cross-chain swap quotes including their metadata
const selectBridgeQuotesWithMetadata = createBridgeSelector([
    ({ quotes }) => quotes,
    selectBridgeFeesPerGas,
    createBridgeSelector([
        (state) => state,
        ({ quoteRequest: { srcChainId } }) => srcChainId,
        ({ quoteRequest: { srcTokenAddress } }) => srcTokenAddress,
    ], exports.selectExchangeRateByChainIdAndAddress),
    createBridgeSelector([
        (state) => state,
        ({ quoteRequest: { destChainId } }) => destChainId,
        ({ quoteRequest: { destTokenAddress } }) => destTokenAddress,
    ], exports.selectExchangeRateByChainIdAndAddress),
    createBridgeSelector([(state) => state, ({ quoteRequest: { srcChainId } }) => srcChainId], (state, chainId) => (0, exports.selectExchangeRateByChainIdAndAddress)(state, chainId, constants_1.AddressZero)),
], (quotes, bridgeFeesPerGas, srcTokenExchangeRate, destTokenExchangeRate, nativeExchangeRate) => {
    const newQuotes = quotes.map((quote) => {
        const sentAmount = (0, quote_1.calcSentAmount)(quote.quote, srcTokenExchangeRate);
        const toTokenAmount = (0, quote_1.calcToAmount)(quote.quote.destTokenAmount, quote.quote.destAsset, destTokenExchangeRate);
        const minToTokenAmount = (0, quote_1.calcToAmount)(quote.quote.minDestTokenAmount, quote.quote.destAsset, destTokenExchangeRate);
        const includedTxFees = (0, quote_1.calcIncludedTxFees)(quote.quote, srcTokenExchangeRate, destTokenExchangeRate);
        let totalEstimatedNetworkFee, totalMaxNetworkFee, relayerFee, gasFee;
        if ((0, bridge_2.isSolanaChainId)(quote.quote.srcChainId)) {
            totalEstimatedNetworkFee = (0, quote_1.calcSolanaTotalNetworkFee)(quote, nativeExchangeRate);
            gasFee = {
                effective: totalEstimatedNetworkFee,
                total: totalEstimatedNetworkFee,
                max: totalEstimatedNetworkFee,
            };
            totalMaxNetworkFee = totalEstimatedNetworkFee;
        }
        else {
            relayerFee = (0, quote_1.calcRelayerFee)(quote, nativeExchangeRate);
            gasFee = (0, quote_1.calcEstimatedAndMaxTotalGasFee)({
                bridgeQuote: quote,
                ...bridgeFeesPerGas,
                ...nativeExchangeRate,
            });
            // Uses effectiveGasFee to calculate the total estimated network fee
            totalEstimatedNetworkFee = (0, quote_1.calcTotalEstimatedNetworkFee)(gasFee, relayerFee);
            totalMaxNetworkFee = (0, quote_1.calcTotalMaxNetworkFee)(gasFee, relayerFee);
        }
        const adjustedReturn = (0, quote_1.calcAdjustedReturn)(toTokenAmount, totalEstimatedNetworkFee, quote.quote);
        const cost = (0, quote_1.calcCost)(adjustedReturn, sentAmount);
        return {
            ...quote,
            // QuoteMetadata fields
            sentAmount,
            toTokenAmount,
            minToTokenAmount,
            swapRate: (0, quote_1.calcSwapRate)(sentAmount.amount, toTokenAmount.amount),
            totalNetworkFee: totalEstimatedNetworkFee,
            totalMaxNetworkFee,
            gasFee,
            adjustedReturn,
            cost,
            includedTxFees,
        };
    });
    return newQuotes;
});
const selectSortedBridgeQuotes = createBridgeSelector([
    selectBridgeQuotesWithMetadata,
    (_, { sortOrder }) => sortOrder,
], (quotesWithMetadata, sortOrder) => {
    switch (sortOrder) {
        case types_1.SortOrder.ETA_ASC:
            return (0, lodash_1.orderBy)(quotesWithMetadata, (quote) => quote.estimatedProcessingTimeInSeconds, 'asc');
        default:
            return (0, lodash_1.orderBy)(quotesWithMetadata, ({ cost }) => cost.valueInCurrency ? Number(cost.valueInCurrency) : 0, 'asc');
    }
});
const selectRecommendedQuote = createBridgeSelector([selectSortedBridgeQuotes], (quotes) => (quotes.length > 0 ? quotes[0] : null));
const selectActiveQuote = createBridgeSelector([
    selectRecommendedQuote,
    (_, { selectedQuote }) => selectedQuote,
], (recommendedQuote, selectedQuote) => selectedQuote ?? recommendedQuote);
const selectIsQuoteGoingToRefresh = createBridgeSelector([
    exports.selectBridgeFeatureFlags,
    (state) => state.quoteRequest.insufficientBal,
    (state) => state.quotesRefreshCount,
], (featureFlags, insufficientBal, quotesRefreshCount) => insufficientBal ? false : featureFlags.maxRefreshCount > quotesRefreshCount);
const selectQuoteRefreshRate = createBridgeSelector([exports.selectBridgeFeatureFlags, (state) => state.quoteRequest.srcChainId], (featureFlags, srcChainId) => (srcChainId
    ? featureFlags.chains[(0, caip_formatters_1.formatChainIdToCaip)(srcChainId)]?.refreshRate
    : featureFlags.refreshRate) ?? featureFlags.refreshRate);
exports.selectIsQuoteExpired = createBridgeSelector([
    selectIsQuoteGoingToRefresh,
    ({ quotesLastFetched }) => quotesLastFetched,
    selectQuoteRefreshRate,
    (_, __, currentTimeInMs) => currentTimeInMs,
], (isQuoteGoingToRefresh, quotesLastFetched, refreshRate, currentTimeInMs) => Boolean(!isQuoteGoingToRefresh &&
    quotesLastFetched &&
    currentTimeInMs - quotesLastFetched > refreshRate));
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
exports.selectBridgeQuotes = createStructuredBridgeSelector({
    sortedQuotes: selectSortedBridgeQuotes,
    recommendedQuote: selectRecommendedQuote,
    activeQuote: selectActiveQuote,
    quotesLastFetchedMs: (state) => state.quotesLastFetched,
    isLoading: (state) => state.quotesLoadingStatus === types_1.RequestStatus.LOADING,
    quoteFetchError: (state) => state.quoteFetchError,
    quotesRefreshCount: (state) => state.quotesRefreshCount,
    quotesInitialLoadTimeMs: (state) => state.quotesInitialLoadTime,
    isQuoteGoingToRefresh: selectIsQuoteGoingToRefresh,
});
const selectMinimumBalanceForRentExemptionInSOL = (state) => new bignumber_js_1.BigNumber(state.minimumBalanceForRentExemptionInLamports ?? 0)
    .div(10 ** 9)
    .toString();
exports.selectMinimumBalanceForRentExemptionInSOL = selectMinimumBalanceForRentExemptionInSOL;
exports.selectDefaultSlippagePercentage = createBridgeSelector([
    (state) => (0, exports.selectBridgeFeatureFlags)(state).chains,
    (_, slippageParams) => slippageParams.srcTokenAddress,
    (_, slippageParams) => slippageParams.destTokenAddress,
    (_, slippageParams) => slippageParams.srcChainId
        ? (0, caip_formatters_1.formatChainIdToCaip)(slippageParams.srcChainId)
        : undefined,
    (_, slippageParams) => slippageParams.destChainId
        ? (0, caip_formatters_1.formatChainIdToCaip)(slippageParams.destChainId)
        : undefined,
], (featureFlagsByChain, srcTokenAddress, destTokenAddress, srcChainId, destChainId) => {
    return (0, slippage_1.getDefaultSlippagePercentage)({
        srcTokenAddress,
        destTokenAddress,
        srcChainId,
        destChainId,
    }, srcChainId ? featureFlagsByChain[srcChainId]?.stablecoins : undefined, destChainId ? featureFlagsByChain[destChainId]?.stablecoins : undefined);
});
//# sourceMappingURL=selectors.cjs.map