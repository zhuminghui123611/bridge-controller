"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatAddressToAssetId = exports.formatAddressToCaipReference = exports.formatChainIdToHex = exports.formatChainIdToDec = exports.formatChainIdToCaip = void 0;
const address_1 = require("@ethersproject/address");
const constants_1 = require("@ethersproject/constants");
const controller_utils_1 = require("@metamask/controller-utils");
const keyring_api_1 = require("@metamask/keyring-api");
const multichain_network_controller_1 = require("@metamask/multichain-network-controller");
const utils_1 = require("@metamask/utils");
const bridge_1 = require("./bridge.cjs");
const types_1 = require("../types.cjs");
/**
 * Converts a chainId to a CaipChainId
 *
 * @param chainId - The chainId to convert
 * @returns The CaipChainId
 */
const formatChainIdToCaip = (chainId) => {
    if ((0, utils_1.isCaipChainId)(chainId)) {
        return chainId;
    }
    if ((0, utils_1.isStrictHexString)(chainId)) {
        return (0, multichain_network_controller_1.toEvmCaipChainId)(chainId);
    }
    if ((0, bridge_1.isSolanaChainId)(chainId)) {
        return keyring_api_1.SolScope.Mainnet;
    }
    if ((0, bridge_1.isBitcoinChainId)(chainId)) {
        return keyring_api_1.BtcScope.Mainnet;
    }
    return (0, multichain_network_controller_1.toEvmCaipChainId)((0, utils_1.numberToHex)(Number(chainId)));
};
exports.formatChainIdToCaip = formatChainIdToCaip;
/**
 * Converts a chainId to a decimal number that can be used for bridge-api requests
 *
 * @param chainId - The chainId to convert
 * @returns The decimal number
 */
const formatChainIdToDec = (chainId) => {
    if ((0, utils_1.isStrictHexString)(chainId)) {
        return (0, controller_utils_1.convertHexToDecimal)(chainId);
    }
    if (chainId === keyring_api_1.SolScope.Mainnet) {
        return types_1.ChainId.SOLANA;
    }
    if (chainId === keyring_api_1.BtcScope.Mainnet) {
        return types_1.ChainId.BTC;
    }
    if ((0, utils_1.isCaipChainId)(chainId)) {
        return Number(chainId.split(':').at(-1));
    }
    if (typeof chainId === 'string') {
        return parseInt(chainId, 10);
    }
    return chainId;
};
exports.formatChainIdToDec = formatChainIdToDec;
/**
 * Converts a chainId to a hex string used to read controller data within the app
 * Hex chainIds are also used for fetching exchange rates
 *
 * @param chainId - The chainId to convert
 * @returns The hex string
 */
const formatChainIdToHex = (chainId) => {
    if ((0, utils_1.isStrictHexString)(chainId)) {
        return chainId;
    }
    if (typeof chainId === 'number' || parseInt(chainId, 10)) {
        return (0, utils_1.numberToHex)(Number(chainId));
    }
    if ((0, utils_1.isCaipChainId)(chainId)) {
        const { reference } = (0, utils_1.parseCaipChainId)(chainId);
        if ((0, utils_1.isCaipReference)(reference) && !isNaN(Number(reference))) {
            return (0, utils_1.numberToHex)(Number(reference));
        }
    }
    // Throw an error if a non-evm chainId is passed to this function
    // This should never happen, but it's a sanity check
    throw new Error(`Invalid cross-chain swaps chainId: ${chainId}`);
};
exports.formatChainIdToHex = formatChainIdToHex;
/**
 * Converts an asset or account address to a string that can be used for bridge-api requests
 *
 * @param address - The address to convert
 * @returns The converted address
 */
const formatAddressToCaipReference = (address) => {
    if ((0, utils_1.isStrictHexString)(address)) {
        return (0, address_1.getAddress)(address);
    }
    // If the address looks like a native token, return the zero address because it's
    // what bridge-api uses to represent a native asset
    if ((0, bridge_1.isNativeAddress)(address)) {
        return constants_1.AddressZero;
    }
    const addressWithoutPrefix = address.split(':').at(-1);
    // If the address is not a valid hex string or CAIP address, throw an error
    // This should never happen, but it's a sanity check
    if (!addressWithoutPrefix) {
        throw new Error('Invalid address');
    }
    return addressWithoutPrefix;
};
exports.formatAddressToCaipReference = formatAddressToCaipReference;
/**
 * Converts an address or assetId to a CaipAssetType
 *
 * @param addressOrAssetId - The address or assetId to convert
 * @param chainId - The chainId of the asset
 * @returns The CaipAssetType
 */
const formatAddressToAssetId = (addressOrAssetId, chainId) => {
    if ((0, utils_1.isCaipAssetType)(addressOrAssetId)) {
        return addressOrAssetId;
    }
    if ((0, bridge_1.isNativeAddress)(addressOrAssetId)) {
        return (0, bridge_1.getNativeAssetForChainId)(chainId).assetId;
    }
    if (chainId === keyring_api_1.SolScope.Mainnet) {
        return utils_1.CaipAssetTypeStruct.create(`${chainId}/token:${addressOrAssetId}`);
    }
    // EVM assets
    if (!(0, utils_1.isStrictHexString)(addressOrAssetId)) {
        return undefined;
    }
    return utils_1.CaipAssetTypeStruct.create(`${(0, exports.formatChainIdToCaip)(chainId)}/erc20:${addressOrAssetId}`);
};
exports.formatAddressToAssetId = formatAddressToAssetId;
//# sourceMappingURL=caip-formatters.cjs.map