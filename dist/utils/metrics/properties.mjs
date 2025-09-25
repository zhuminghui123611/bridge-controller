import { MetricsSwapType } from "./constants.mjs";
import { DEFAULT_BRIDGE_CONTROLLER_STATE } from "../../constants/bridge.mjs";
import { getNativeAssetForChainId, isCrossChain } from "../bridge.mjs";
import { formatAddressToAssetId, formatChainIdToCaip } from "../caip-formatters.mjs";
export const toInputChangedPropertyKey = {
    srcTokenAddress: 'token_source',
    destTokenAddress: 'token_destination',
    srcChainId: 'chain_source',
    destChainId: 'chain_destination',
    slippage: 'slippage',
};
export const toInputChangedPropertyValue = {
    srcTokenAddress: ({ srcTokenAddress, srcChainId }) => srcChainId
        ? formatAddressToAssetId(srcTokenAddress ?? '', srcChainId)
        : undefined,
    destTokenAddress: ({ destTokenAddress, destChainId }) => destChainId
        ? formatAddressToAssetId(destTokenAddress ?? '', destChainId)
        : undefined,
    srcChainId: ({ srcChainId }) => srcChainId ? formatChainIdToCaip(srcChainId) : undefined,
    destChainId: ({ destChainId }) => destChainId ? formatChainIdToCaip(destChainId) : undefined,
    slippage: ({ slippage }) => (slippage ? Number(slippage) : slippage),
};
export const getSwapType = (srcChainId, destChainId) => {
    if (srcChainId && !isCrossChain(srcChainId, destChainId ?? srcChainId)) {
        return MetricsSwapType.SINGLE;
    }
    return MetricsSwapType.CROSSCHAIN;
};
export const getSwapTypeFromQuote = (quoteRequest) => {
    return getSwapType(quoteRequest.srcChainId, quoteRequest.destChainId);
};
export const formatProviderLabel = ({ bridgeId, bridges, }) => `${bridgeId}_${bridges[0]}`;
export const getRequestParams = ({ destChainId, srcTokenAddress, destTokenAddress, }, srcChainIdCaip) => {
    return {
        chain_id_source: srcChainIdCaip,
        chain_id_destination: destChainId ? formatChainIdToCaip(destChainId) : null,
        token_address_source: srcTokenAddress
            ? (formatAddressToAssetId(srcTokenAddress, srcChainIdCaip) ??
                getNativeAssetForChainId(srcChainIdCaip)?.assetId ??
                null)
            : (getNativeAssetForChainId(srcChainIdCaip)?.assetId ?? null),
        token_address_destination: destTokenAddress
            ? (formatAddressToAssetId(destTokenAddress, destChainId ?? srcChainIdCaip) ?? null)
            : null,
    };
};
export const isHardwareWallet = (selectedAccount) => {
    return selectedAccount?.metadata?.keyring.type?.includes('Hardware') ?? false;
};
/**
 * @param slippage - The slippage percentage
 * @returns Whether the default slippage was overridden by the user
 *
 * @deprecated This function should not be used. Use {@link selectDefaultSlippagePercentage} instead.
 */
export const isCustomSlippage = (slippage) => {
    return slippage !== DEFAULT_BRIDGE_CONTROLLER_STATE.quoteRequest.slippage;
};
//# sourceMappingURL=properties.mjs.map