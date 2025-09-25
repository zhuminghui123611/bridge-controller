import { AddressZero } from "@ethersproject/constants";
import { Contract } from "@ethersproject/contracts";
import { BtcScope, SolScope } from "@metamask/keyring-api";
import { abiERC20 } from "@metamask/metamask-eth-abis";
import { isCaipChainId, isStrictHexString } from "@metamask/utils";
import { formatChainIdToCaip, formatChainIdToDec, formatChainIdToHex } from "./caip-formatters.mjs";
import { DEFAULT_BRIDGE_CONTROLLER_STATE, ETH_USDT_ADDRESS, METABRIDGE_ETHEREUM_ADDRESS } from "../constants/bridge.mjs";
import { CHAIN_IDS } from "../constants/chains.mjs";
import { SWAPS_CHAINID_DEFAULT_TOKEN_MAP, SYMBOL_TO_SLIP44_MAP } from "../constants/tokens.mjs";
import { ChainId } from "../types.mjs";
export const getDefaultBridgeControllerState = () => {
    return DEFAULT_BRIDGE_CONTROLLER_STATE;
};
/**
 * Returns the native assetType for a given chainId and native currency symbol
 * Note that the return value is used as the assetId although it is a CaipAssetType
 *
 * @param chainId - The chainId to get the native assetType for
 * @param nativeCurrencySymbol - The native currency symbol for the given chainId
 * @returns The native assetType for the given chainId
 */
const getNativeAssetCaipAssetType = (chainId, nativeCurrencySymbol) => {
    return `${formatChainIdToCaip(chainId)}/${SYMBOL_TO_SLIP44_MAP[nativeCurrencySymbol]}`;
};
/**
 * Returns the native swaps or bridge asset for a given chainId
 *
 * @param chainId - The chainId to get the default token for
 * @returns The native asset for the given chainId
 * @throws If no native asset is defined for the given chainId
 */
export const getNativeAssetForChainId = (chainId) => {
    const chainIdInCaip = formatChainIdToCaip(chainId);
    const nativeToken = SWAPS_CHAINID_DEFAULT_TOKEN_MAP[formatChainIdToCaip(chainId)] ??
        SWAPS_CHAINID_DEFAULT_TOKEN_MAP[formatChainIdToHex(chainId)];
    if (!nativeToken) {
        throw new Error(`No XChain Swaps native asset found for chainId: ${chainId}`);
    }
    return {
        ...nativeToken,
        chainId: formatChainIdToDec(chainId),
        assetId: getNativeAssetCaipAssetType(chainIdInCaip, nativeToken.symbol),
    };
};
/**
 * A function to return the txParam data for setting allowance to 0 for USDT on Ethereum
 *
 * @returns The txParam data that will reset allowance to 0, combine it with the approval tx params received from Bridge API
 */
export const getEthUsdtResetData = () => {
    const UsdtContractInterface = new Contract(ETH_USDT_ADDRESS, abiERC20)
        .interface;
    const data = UsdtContractInterface.encodeFunctionData('approve', [
        METABRIDGE_ETHEREUM_ADDRESS,
        '0',
    ]);
    return data;
};
export const isEthUsdt = (chainId, address) => chainId === CHAIN_IDS.MAINNET &&
    address.toLowerCase() === ETH_USDT_ADDRESS.toLowerCase();
export const sumHexes = (...hexStrings) => {
    if (hexStrings.length === 0) {
        return '0x0';
    }
    const sum = hexStrings.reduce((acc, hex) => acc + BigInt(hex), BigInt(0));
    return `0x${sum.toString(16)}`;
};
/**
 * Checks whether the provided address is strictly equal to the address for
 * the default swaps token of the provided chain.
 *
 * @param address - The string to compare to the default token address
 * @param chainId - The hex encoded chain ID of the default swaps token to check
 * @returns Whether the address is the provided chain's default token address
 */
export const isSwapsDefaultTokenAddress = (address, chainId) => {
    if (!address || !chainId) {
        return false;
    }
    return address === getNativeAssetForChainId(chainId)?.address;
};
/**
 * Checks whether the provided symbol is strictly equal to the symbol for
 * the default swaps token of the provided chain.
 *
 * @param symbol - The string to compare to the default token symbol
 * @param chainId - The hex encoded chain ID of the default swaps token to check
 * @returns Whether the symbol is the provided chain's default token symbol
 */
export const isSwapsDefaultTokenSymbol = (symbol, chainId) => {
    if (!symbol || !chainId) {
        return false;
    }
    return symbol === getNativeAssetForChainId(chainId)?.symbol;
};
/**
 * Checks whether the address is a native asset in any supported xchain swaps network
 *
 * @param address - The address to check
 * @returns Whether the address is a native asset
 */
export const isNativeAddress = (address) => address === AddressZero || // bridge and swap apis set the native asset address to zero
    address === '' || // assets controllers set the native asset address to an empty string
    !address ||
    (!isStrictHexString(address) &&
        Object.values(SYMBOL_TO_SLIP44_MAP).some(
        // check if it matches any supported SLIP44 references
        (reference) => address.includes(reference) || reference.endsWith(address)));
/**
 * Checks whether the chainId matches Solana in CaipChainId or number format
 *
 * @param chainId - The chainId to check
 * @returns Whether the chainId is Solana
 */
export const isSolanaChainId = (chainId) => {
    if (isCaipChainId(chainId)) {
        return chainId === SolScope.Mainnet.toString();
    }
    return chainId.toString() === ChainId.SOLANA.toString();
};
export const isBitcoinChainId = (chainId) => {
    if (isCaipChainId(chainId)) {
        return chainId === BtcScope.Mainnet.toString();
    }
    return chainId.toString() === ChainId.BTC.toString();
};
/**
 * Checks whether the transaction is a cross-chain transaction by comparing the source and destination chainIds
 *
 * @param srcChainId - The source chainId
 * @param destChainId - The destination chainId
 * @returns Whether the transaction is a cross-chain transaction
 */
export const isCrossChain = (srcChainId, destChainId) => {
    try {
        if (!destChainId) {
            return false;
        }
        return formatChainIdToCaip(srcChainId) !== formatChainIdToCaip(destChainId);
    }
    catch {
        return false;
    }
};
//# sourceMappingURL=bridge.mjs.map