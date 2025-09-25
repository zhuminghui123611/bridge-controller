"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toExchangeRates = exports.getAssetIdsForToken = void 0;
const bridge_1 = require("./bridge.cjs");
const caip_formatters_1 = require("./caip-formatters.cjs");
const getAssetIdsForToken = (tokenAddress, chainId) => {
    const assetIdsToFetch = [];
    const assetId = (0, caip_formatters_1.formatAddressToAssetId)(tokenAddress, chainId);
    if (assetId) {
        assetIdsToFetch.push(assetId);
        (0, bridge_1.getNativeAssetForChainId)(chainId)?.assetId &&
            assetIdsToFetch.push((0, bridge_1.getNativeAssetForChainId)(chainId).assetId);
    }
    return assetIdsToFetch;
};
exports.getAssetIdsForToken = getAssetIdsForToken;
const toExchangeRates = (currency, pricesByAssetId) => {
    const exchangeRates = Object.entries(pricesByAssetId).reduce((acc, [assetId, prices]) => {
        if (prices) {
            acc[assetId] = {
                exchangeRate: prices[currency],
                usdExchangeRate: prices.usd,
            };
        }
        return acc;
    }, {});
    return exchangeRates;
};
exports.toExchangeRates = toExchangeRates;
//# sourceMappingURL=assets.cjs.map