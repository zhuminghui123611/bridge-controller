"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isCrossChain = exports.isBitcoinChainId = exports.isSolanaChainId = exports.isNativeAddress = exports.isSwapsDefaultTokenSymbol = exports.isSwapsDefaultTokenAddress = exports.sumHexes = exports.isEthUsdt = exports.getEthUsdtResetData = exports.getNativeAssetForChainId = exports.getDefaultBridgeControllerState = void 0;
const constants_1 = require("@ethersproject/constants");
const contracts_1 = require("@ethersproject/contracts");
const keyring_api_1 = require("@metamask/keyring-api");
const metamask_eth_abis_1 = require("@metamask/metamask-eth-abis");
const utils_1 = require("@metamask/utils");
const caip_formatters_1 = require("./caip-formatters.cjs");
const bridge_1 = require("../constants/bridge.cjs");
const chains_1 = require("../constants/chains.cjs");
const tokens_1 = require("../constants/tokens.cjs");
const types_1 = require("../types.cjs");
const getDefaultBridgeControllerState = () => {
    return bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE;
};
exports.getDefaultBridgeControllerState = getDefaultBridgeControllerState;
/**
 * Returns the native assetType for a given chainId and native currency symbol
 * Note that the return value is used as the assetId although it is a CaipAssetType
 *
 * @param chainId - The chainId to get the native assetType for
 * @param nativeCurrencySymbol - The native currency symbol for the given chainId
 * @returns The native assetType for the given chainId
 */
const getNativeAssetCaipAssetType = (chainId, nativeCurrencySymbol) => {
    return `${(0, caip_formatters_1.formatChainIdToCaip)(chainId)}/${tokens_1.SYMBOL_TO_SLIP44_MAP[nativeCurrencySymbol]}`;
};
/**
 * Returns the native swaps or bridge asset for a given chainId
 *
 * @param chainId - The chainId to get the default token for
 * @returns The native asset for the given chainId
 * @throws If no native asset is defined for the given chainId
 */
const getNativeAssetForChainId = (chainId) => {
    const chainIdInCaip = (0, caip_formatters_1.formatChainIdToCaip)(chainId);
    const nativeToken = tokens_1.SWAPS_CHAINID_DEFAULT_TOKEN_MAP[(0, caip_formatters_1.formatChainIdToCaip)(chainId)] ??
        tokens_1.SWAPS_CHAINID_DEFAULT_TOKEN_MAP[(0, caip_formatters_1.formatChainIdToHex)(chainId)];
    if (!nativeToken) {
        throw new Error(`No XChain Swaps native asset found for chainId: ${chainId}`);
    }
    return {
        ...nativeToken,
        chainId: (0, caip_formatters_1.formatChainIdToDec)(chainId),
        assetId: getNativeAssetCaipAssetType(chainIdInCaip, nativeToken.symbol),
    };
};
exports.getNativeAssetForChainId = getNativeAssetForChainId;
/**
 * A function to return the txParam data for setting allowance to 0 for USDT on Ethereum
 *
 * @returns The txParam data that will reset allowance to 0, combine it with the approval tx params received from Bridge API
 */
const getEthUsdtResetData = () => {
    const UsdtContractInterface = new contracts_1.Contract(bridge_1.ETH_USDT_ADDRESS, metamask_eth_abis_1.abiERC20)
        .interface;
    const data = UsdtContractInterface.encodeFunctionData('approve', [
        bridge_1.METABRIDGE_ETHEREUM_ADDRESS,
        '0',
    ]);
    return data;
};
exports.getEthUsdtResetData = getEthUsdtResetData;
const isEthUsdt = (chainId, address) => chainId === chains_1.CHAIN_IDS.MAINNET &&
    address.toLowerCase() === bridge_1.ETH_USDT_ADDRESS.toLowerCase();
exports.isEthUsdt = isEthUsdt;
const sumHexes = (...hexStrings) => {
    if (hexStrings.length === 0) {
        return '0x0';
    }
    const sum = hexStrings.reduce((acc, hex) => acc + BigInt(hex), BigInt(0));
    return `0x${sum.toString(16)}`;
};
exports.sumHexes = sumHexes;
/**
 * Checks whether the provided address is strictly equal to the address for
 * the default swaps token of the provided chain.
 *
 * @param address - The string to compare to the default token address
 * @param chainId - The hex encoded chain ID of the default swaps token to check
 * @returns Whether the address is the provided chain's default token address
 */
const isSwapsDefaultTokenAddress = (address, chainId) => {
    if (!address || !chainId) {
        return false;
    }
    return address === (0, exports.getNativeAssetForChainId)(chainId)?.address;
};
exports.isSwapsDefaultTokenAddress = isSwapsDefaultTokenAddress;
/**
 * Checks whether the provided symbol is strictly equal to the symbol for
 * the default swaps token of the provided chain.
 *
 * @param symbol - The string to compare to the default token symbol
 * @param chainId - The hex encoded chain ID of the default swaps token to check
 * @returns Whether the symbol is the provided chain's default token symbol
 */
const isSwapsDefaultTokenSymbol = (symbol, chainId) => {
    if (!symbol || !chainId) {
        return false;
    }
    return symbol === (0, exports.getNativeAssetForChainId)(chainId)?.symbol;
};
exports.isSwapsDefaultTokenSymbol = isSwapsDefaultTokenSymbol;
/**
 * Checks whether the address is a native asset in any supported xchain swaps network
 *
 * @param address - The address to check
 * @returns Whether the address is a native asset
 */
const isNativeAddress = (address) => address === constants_1.AddressZero || // bridge and swap apis set the native asset address to zero
    address === '' || // assets controllers set the native asset address to an empty string
    !address ||
    (!(0, utils_1.isStrictHexString)(address) &&
        Object.values(tokens_1.SYMBOL_TO_SLIP44_MAP).some(
        // check if it matches any supported SLIP44 references
        (reference) => address.includes(reference) || reference.endsWith(address)));
exports.isNativeAddress = isNativeAddress;
/**
 * Checks whether the chainId matches Solana in CaipChainId or number format
 *
 * @param chainId - The chainId to check
 * @returns Whether the chainId is Solana
 */
const isSolanaChainId = (chainId) => {
    if ((0, utils_1.isCaipChainId)(chainId)) {
        return chainId === keyring_api_1.SolScope.Mainnet.toString();
    }
    return chainId.toString() === types_1.ChainId.SOLANA.toString();
};
exports.isSolanaChainId = isSolanaChainId;
const isBitcoinChainId = (chainId) => {
    if ((0, utils_1.isCaipChainId)(chainId)) {
        return chainId === keyring_api_1.BtcScope.Mainnet.toString();
    }
    return chainId.toString() === types_1.ChainId.BTC.toString();
};
exports.isBitcoinChainId = isBitcoinChainId;
/**
 * Checks whether the transaction is a cross-chain transaction by comparing the source and destination chainIds
 *
 * @param srcChainId - The source chainId
 * @param destChainId - The destination chainId
 * @returns Whether the transaction is a cross-chain transaction
 */
const isCrossChain = (srcChainId, destChainId) => {
    try {
        if (!destChainId) {
            return false;
        }
        return (0, caip_formatters_1.formatChainIdToCaip)(srcChainId) !== (0, caip_formatters_1.formatChainIdToCaip)(destChainId);
    }
    catch {
        return false;
    }
};
exports.isCrossChain = isCrossChain;
//# sourceMappingURL=bridge.cjs.map