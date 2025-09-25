"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isCustomSlippage = exports.isHardwareWallet = exports.getRequestParams = exports.formatProviderLabel = exports.getSwapTypeFromQuote = exports.getSwapType = exports.toInputChangedPropertyValue = exports.toInputChangedPropertyKey = void 0;
const constants_1 = require("./constants.cjs");
const bridge_1 = require("../../constants/bridge.cjs");
const bridge_2 = require("../bridge.cjs");
const caip_formatters_1 = require("../caip-formatters.cjs");
exports.toInputChangedPropertyKey = {
    srcTokenAddress: 'token_source',
    destTokenAddress: 'token_destination',
    srcChainId: 'chain_source',
    destChainId: 'chain_destination',
    slippage: 'slippage',
};
exports.toInputChangedPropertyValue = {
    srcTokenAddress: ({ srcTokenAddress, srcChainId }) => srcChainId
        ? (0, caip_formatters_1.formatAddressToAssetId)(srcTokenAddress ?? '', srcChainId)
        : undefined,
    destTokenAddress: ({ destTokenAddress, destChainId }) => destChainId
        ? (0, caip_formatters_1.formatAddressToAssetId)(destTokenAddress ?? '', destChainId)
        : undefined,
    srcChainId: ({ srcChainId }) => srcChainId ? (0, caip_formatters_1.formatChainIdToCaip)(srcChainId) : undefined,
    destChainId: ({ destChainId }) => destChainId ? (0, caip_formatters_1.formatChainIdToCaip)(destChainId) : undefined,
    slippage: ({ slippage }) => (slippage ? Number(slippage) : slippage),
};
const getSwapType = (srcChainId, destChainId) => {
    if (srcChainId && !(0, bridge_2.isCrossChain)(srcChainId, destChainId ?? srcChainId)) {
        return constants_1.MetricsSwapType.SINGLE;
    }
    return constants_1.MetricsSwapType.CROSSCHAIN;
};
exports.getSwapType = getSwapType;
const getSwapTypeFromQuote = (quoteRequest) => {
    return (0, exports.getSwapType)(quoteRequest.srcChainId, quoteRequest.destChainId);
};
exports.getSwapTypeFromQuote = getSwapTypeFromQuote;
const formatProviderLabel = ({ bridgeId, bridges, }) => `${bridgeId}_${bridges[0]}`;
exports.formatProviderLabel = formatProviderLabel;
const getRequestParams = ({ destChainId, srcTokenAddress, destTokenAddress, }, srcChainIdCaip) => {
    return {
        chain_id_source: srcChainIdCaip,
        chain_id_destination: destChainId ? (0, caip_formatters_1.formatChainIdToCaip)(destChainId) : null,
        token_address_source: srcTokenAddress
            ? ((0, caip_formatters_1.formatAddressToAssetId)(srcTokenAddress, srcChainIdCaip) ??
                (0, bridge_2.getNativeAssetForChainId)(srcChainIdCaip)?.assetId ??
                null)
            : ((0, bridge_2.getNativeAssetForChainId)(srcChainIdCaip)?.assetId ?? null),
        token_address_destination: destTokenAddress
            ? ((0, caip_formatters_1.formatAddressToAssetId)(destTokenAddress, destChainId ?? srcChainIdCaip) ?? null)
            : null,
    };
};
exports.getRequestParams = getRequestParams;
const isHardwareWallet = (selectedAccount) => {
    return selectedAccount?.metadata?.keyring.type?.includes('Hardware') ?? false;
};
exports.isHardwareWallet = isHardwareWallet;
/**
 * @param slippage - The slippage percentage
 * @returns Whether the default slippage was overridden by the user
 *
 * @deprecated This function should not be used. Use {@link selectDefaultSlippagePercentage} instead.
 */
const isCustomSlippage = (slippage) => {
    return slippage !== bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quoteRequest.slippage;
};
exports.isCustomSlippage = isCustomSlippage;
//# sourceMappingURL=properties.cjs.map