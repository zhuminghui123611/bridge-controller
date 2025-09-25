"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hasSufficientBalance = exports.calcLatestSrcBalance = exports.fetchTokenBalance = void 0;
const address_1 = require("@ethersproject/address");
const contracts_1 = require("@ethersproject/contracts");
const providers_1 = require("@ethersproject/providers");
const metamask_eth_abis_1 = require("@metamask/metamask-eth-abis");
const bridge_1 = require("./bridge.cjs");
const fetchTokenBalance = async (address, userAddress, provider) => {
    const ethersProvider = new providers_1.Web3Provider(provider);
    const tokenContract = new contracts_1.Contract(address, metamask_eth_abis_1.abiERC20, ethersProvider);
    const tokenBalancePromise = typeof tokenContract?.balanceOf === 'function'
        ? tokenContract.balanceOf(userAddress)
        : Promise.resolve(undefined);
    return await tokenBalancePromise;
};
exports.fetchTokenBalance = fetchTokenBalance;
const calcLatestSrcBalance = async (provider, selectedAddress, tokenAddress, chainId) => {
    if (tokenAddress && chainId) {
        if ((0, bridge_1.isNativeAddress)(tokenAddress)) {
            const ethersProvider = new providers_1.Web3Provider(provider);
            return await ethersProvider.getBalance((0, address_1.getAddress)(selectedAddress));
        }
        return await (0, exports.fetchTokenBalance)(tokenAddress, selectedAddress, provider);
    }
    return undefined;
};
exports.calcLatestSrcBalance = calcLatestSrcBalance;
const hasSufficientBalance = async (provider, selectedAddress, tokenAddress, fromTokenAmount, chainId) => {
    const srcTokenBalance = await (0, exports.calcLatestSrcBalance)(provider, selectedAddress, tokenAddress, chainId);
    return srcTokenBalance ? srcTokenBalance.gte(fromTokenAmount) : false;
};
exports.hasSufficientBalance = hasSufficientBalance;
//# sourceMappingURL=balance.cjs.map