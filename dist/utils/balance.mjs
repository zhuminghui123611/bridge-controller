import { getAddress } from "@ethersproject/address";
import { Contract } from "@ethersproject/contracts";
import { Web3Provider } from "@ethersproject/providers";
import { abiERC20 } from "@metamask/metamask-eth-abis";
import { isNativeAddress } from "./bridge.mjs";
export const fetchTokenBalance = async (address, userAddress, provider) => {
    const ethersProvider = new Web3Provider(provider);
    const tokenContract = new Contract(address, abiERC20, ethersProvider);
    const tokenBalancePromise = typeof tokenContract?.balanceOf === 'function'
        ? tokenContract.balanceOf(userAddress)
        : Promise.resolve(undefined);
    return await tokenBalancePromise;
};
export const calcLatestSrcBalance = async (provider, selectedAddress, tokenAddress, chainId) => {
    if (tokenAddress && chainId) {
        if (isNativeAddress(tokenAddress)) {
            const ethersProvider = new Web3Provider(provider);
            return await ethersProvider.getBalance(getAddress(selectedAddress));
        }
        return await fetchTokenBalance(tokenAddress, selectedAddress, provider);
    }
    return undefined;
};
export const hasSufficientBalance = async (provider, selectedAddress, tokenAddress, fromTokenAmount, chainId) => {
    const srcTokenBalance = await calcLatestSrcBalance(provider, selectedAddress, tokenAddress, chainId);
    return srcTokenBalance ? srcTokenBalance.gte(fromTokenAmount) : false;
};
//# sourceMappingURL=balance.mjs.map