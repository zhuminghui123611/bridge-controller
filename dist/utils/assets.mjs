import { getNativeAssetForChainId } from "./bridge.mjs";
import { formatAddressToAssetId } from "./caip-formatters.mjs";
export const getAssetIdsForToken = (tokenAddress, chainId) => {
    const assetIdsToFetch = [];
    const assetId = formatAddressToAssetId(tokenAddress, chainId);
    if (assetId) {
        assetIdsToFetch.push(assetId);
        getNativeAssetForChainId(chainId)?.assetId &&
            assetIdsToFetch.push(getNativeAssetForChainId(chainId).assetId);
    }
    return assetIdsToFetch;
};
export const toExchangeRates = (currency, pricesByAssetId) => {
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
//# sourceMappingURL=assets.mjs.map