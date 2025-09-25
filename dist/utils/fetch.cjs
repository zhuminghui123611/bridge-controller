"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchAssetPrices = exports.fetchBridgeQuotes = exports.fetchBridgeTokens = exports.getClientIdHeader = void 0;
const superstruct_1 = require("@metamask/superstruct");
const utils_1 = require("@metamask/utils");
const caip_formatters_1 = require("./caip-formatters.cjs");
const validators_1 = require("./validators.cjs");
const CACHE_REFRESH_TEN_MINUTES = 10 * utils_1.Duration.Minute;
const getClientIdHeader = (clientId) => ({
    'X-Client-Id': clientId,
});
exports.getClientIdHeader = getClientIdHeader;
/**
 * Returns a list of enabled (unblocked) tokens
 *
 * @param chainId - The chain ID to fetch tokens for
 * @param clientId - The client ID for metrics
 * @param fetchFn - The fetch function to use
 * @param bridgeApiBaseUrl - The base URL for the bridge API
 * @returns A list of enabled (unblocked) tokens
 */
async function fetchBridgeTokens(chainId, clientId, fetchFn, bridgeApiBaseUrl) {
    // TODO make token api v2 call
    const url = `${bridgeApiBaseUrl}/getTokens?chainId=${(0, caip_formatters_1.formatChainIdToDec)(chainId)}`;
    // TODO we will need to cache these. In Extension fetchWithCache is used. This is due to the following:
    // If we allow selecting dest networks which the user has not imported,
    // note that the Assets controller won't be able to provide tokens. In extension we fetch+cache the token list from bridge-api to handle this
    const tokens = await fetchFn(url, {
        headers: (0, exports.getClientIdHeader)(clientId),
        cacheOptions: { cacheRefreshTime: CACHE_REFRESH_TEN_MINUTES },
        functionName: 'fetchBridgeTokens',
    });
    const transformedTokens = {};
    tokens.forEach((token) => {
        if ((0, validators_1.validateSwapsTokenObject)(token)) {
            transformedTokens[token.address] = token;
        }
    });
    return transformedTokens;
}
exports.fetchBridgeTokens = fetchBridgeTokens;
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
async function fetchBridgeQuotes(request, signal, clientId, fetchFn, bridgeApiBaseUrl) {
    const destWalletAddress = request.destWalletAddress ?? request.walletAddress;
    // Transform the generic quote request into QuoteRequest
    const normalizedRequest = {
        walletAddress: (0, caip_formatters_1.formatAddressToCaipReference)(request.walletAddress),
        destWalletAddress: (0, caip_formatters_1.formatAddressToCaipReference)(destWalletAddress),
        srcChainId: (0, caip_formatters_1.formatChainIdToDec)(request.srcChainId),
        destChainId: (0, caip_formatters_1.formatChainIdToDec)(request.destChainId),
        srcTokenAddress: (0, caip_formatters_1.formatAddressToCaipReference)(request.srcTokenAddress),
        destTokenAddress: (0, caip_formatters_1.formatAddressToCaipReference)(request.destTokenAddress),
        srcTokenAmount: request.srcTokenAmount,
        insufficientBal: Boolean(request.insufficientBal),
        resetApproval: Boolean(request.resetApproval),
        gasIncluded: Boolean(request.gasIncluded),
        gasIncluded7702: Boolean(request.gasIncluded7702),
    };
    if (request.slippage !== undefined) {
        normalizedRequest.slippage = request.slippage;
    }
    if (request.noFee !== undefined) {
        normalizedRequest.noFee = request.noFee;
    }
    if (request.aggIds && request.aggIds.length > 0) {
        normalizedRequest.aggIds = request.aggIds;
    }
    if (request.bridgeIds && request.bridgeIds.length > 0) {
        normalizedRequest.bridgeIds = request.bridgeIds;
    }
    const queryParams = new URLSearchParams();
    Object.entries(normalizedRequest).forEach(([key, value]) => {
        queryParams.append(key, value.toString());
    });
    const url = `${bridgeApiBaseUrl}/getQuote?${queryParams}`;
    const quotes = await fetchFn(url, {
        headers: (0, exports.getClientIdHeader)(clientId),
        signal,
        cacheOptions: { cacheRefreshTime: 0 },
        functionName: 'fetchBridgeQuotes',
    });
    const uniqueValidationFailures = new Set([]);
    const filteredQuotes = quotes.filter((quoteResponse) => {
        try {
            return (0, validators_1.validateQuoteResponse)(quoteResponse);
        }
        catch (error) {
            if (error instanceof superstruct_1.StructError) {
                error.failures().forEach(({ branch, path }) => {
                    const aggregatorId = branch?.[0]?.quote?.bridgeId ||
                        branch?.[0]?.quote?.bridges?.[0] ||
                        quoteResponse?.quote?.bridgeId ||
                        quoteResponse?.quote?.bridges?.[0] ||
                        'unknown';
                    const pathString = path?.join('.') || 'unknown';
                    uniqueValidationFailures.add([aggregatorId, pathString].join('|'));
                });
            }
            return false;
        }
    });
    const validationFailures = Array.from(uniqueValidationFailures);
    if (uniqueValidationFailures.size > 0) {
        console.warn('Quote validation failed', validationFailures);
    }
    return {
        quotes: filteredQuotes,
        validationFailures,
    };
}
exports.fetchBridgeQuotes = fetchBridgeQuotes;
const fetchAssetPricesForCurrency = async (request) => {
    const { currency, assetIds, clientId, fetchFn } = request;
    const validAssetIds = Array.from(assetIds).filter(Boolean);
    if (validAssetIds.length === 0) {
        return {};
    }
    const queryParams = new URLSearchParams({
        assetIds: validAssetIds.filter(Boolean).join(','),
        vsCurrency: currency,
    });
    const url = `https://price.api.cx.metamask.io/v3/spot-prices?${queryParams}`;
    const priceApiResponse = (await fetchFn(url, {
        headers: (0, exports.getClientIdHeader)(clientId),
        cacheOptions: { cacheRefreshTime: Number(utils_1.Duration.Second * 30) },
        functionName: 'fetchAssetExchangeRates',
    }));
    if (!priceApiResponse || typeof priceApiResponse !== 'object') {
        return {};
    }
    return Object.entries(priceApiResponse).reduce((acc, [assetId, currencyToPrice]) => {
        if (!currencyToPrice) {
            return acc;
        }
        if (!acc[assetId]) {
            acc[assetId] = {};
        }
        if (currencyToPrice[currency]) {
            acc[assetId][currency] =
                currencyToPrice[currency].toString();
        }
        return acc;
    }, {});
};
/**
 * Fetches the asset prices from the price API for multiple currencies
 *
 * @param request - The request object
 * @returns The asset prices by assetId
 */
const fetchAssetPrices = async (request) => {
    const { currencies, ...args } = request;
    const combinedPrices = await Promise.allSettled(Array.from(currencies).map(async (currency) => await fetchAssetPricesForCurrency({ ...args, currency }))).then((priceApiResponse) => {
        return priceApiResponse.reduce((acc, result) => {
            if (result.status === 'fulfilled') {
                Object.entries(result.value).forEach(([assetId, currencyToPrice]) => {
                    const existingPrices = acc[assetId];
                    if (!existingPrices) {
                        acc[assetId] = {};
                    }
                    Object.entries(currencyToPrice).forEach(([currency, price]) => {
                        acc[assetId][currency] = price;
                    });
                });
            }
            return acc;
        }, {});
    });
    return combinedPrices;
};
exports.fetchAssetPrices = fetchAssetPrices;
//# sourceMappingURL=fetch.cjs.map