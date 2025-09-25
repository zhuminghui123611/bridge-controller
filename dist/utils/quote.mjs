import { convertHexToDecimal, toHex, weiHexToGweiDec } from "@metamask/controller-utils";
import { BigNumber } from "bignumber.js";
import { isNativeAddress, isSolanaChainId } from "./bridge.mjs";
export const isValidQuoteRequest = (partialRequest, requireAmount = true) => {
    const stringFields = [
        'srcTokenAddress',
        'destTokenAddress',
        'srcChainId',
        'destChainId',
        'walletAddress',
    ];
    if (requireAmount) {
        stringFields.push('srcTokenAmount');
    }
    // If bridging and one of the chains is solana, require the dest wallet address
    if (partialRequest.destChainId &&
        partialRequest.srcChainId &&
        isSolanaChainId(partialRequest.destChainId) ===
            !isSolanaChainId(partialRequest.srcChainId)) {
        stringFields.push('destWalletAddress');
        if (!partialRequest.destWalletAddress) {
            return false;
        }
    }
    const numberFields = [];
    // if slippage is defined, require it to be a number
    if (partialRequest.slippage !== undefined) {
        numberFields.push('slippage');
    }
    return (stringFields.every((field) => field in partialRequest &&
        typeof partialRequest[field] ===
            'string' &&
        partialRequest[field] !== undefined &&
        partialRequest[field] !== '' &&
        partialRequest[field] !== null) &&
        numberFields.every((field) => field in partialRequest &&
            typeof partialRequest[field] ===
                'number' &&
            partialRequest[field] !== undefined &&
            !isNaN(Number(partialRequest[field])) &&
            partialRequest[field] !== null) &&
        (requireAmount
            ? Boolean((partialRequest.srcTokenAmount ?? '').match(/^[1-9]\d*$/u))
            : true));
};
/**
 * Generates a pseudo-unique string that identifies each quote by aggregator, bridge, and steps
 *
 * @param quote - The quote to generate an identifier for
 * @returns A pseudo-unique string that identifies the quote
 */
export const getQuoteIdentifier = (quote) => `${quote.bridgeId}-${quote.bridges[0]}-${quote.steps.length}`;
const calcTokenAmount = (value, decimals) => {
    const divisor = new BigNumber(10).pow(decimals ?? 0);
    return new BigNumber(value).div(divisor);
};
export const calcSolanaTotalNetworkFee = (bridgeQuote, { exchangeRate, usdExchangeRate }) => {
    const { solanaFeesInLamports } = bridgeQuote;
    const solanaFeeInNative = calcTokenAmount(solanaFeesInLamports ?? '0', 9);
    return {
        amount: solanaFeeInNative.toString(),
        valueInCurrency: exchangeRate
            ? solanaFeeInNative.times(exchangeRate).toString()
            : null,
        usd: usdExchangeRate
            ? solanaFeeInNative.times(usdExchangeRate).toString()
            : null,
    };
};
export const calcToAmount = (destTokenAmount, destAsset, { exchangeRate, usdExchangeRate }) => {
    const normalizedDestAmount = calcTokenAmount(destTokenAmount, destAsset.decimals);
    return {
        amount: normalizedDestAmount.toString(),
        valueInCurrency: exchangeRate
            ? normalizedDestAmount.times(exchangeRate).toString()
            : null,
        usd: usdExchangeRate
            ? normalizedDestAmount.times(usdExchangeRate).toString()
            : null,
    };
};
export const calcSentAmount = ({ srcTokenAmount, srcAsset, feeData }, { exchangeRate, usdExchangeRate }) => {
    // Find all fees that will be taken from the src token
    const srcTokenFees = Object.values(feeData).filter((fee) => fee && fee.amount && fee.asset?.assetId === srcAsset.assetId);
    const sentAmount = srcTokenFees.reduce((acc, { amount }) => acc.plus(amount), new BigNumber(srcTokenAmount));
    const normalizedSentAmount = calcTokenAmount(sentAmount, srcAsset.decimals);
    return {
        amount: normalizedSentAmount.toString(),
        valueInCurrency: exchangeRate
            ? normalizedSentAmount.times(exchangeRate).toString()
            : null,
        usd: usdExchangeRate
            ? normalizedSentAmount.times(usdExchangeRate).toString()
            : null,
    };
};
export const calcRelayerFee = ({ quote, trade }, { exchangeRate, usdExchangeRate }) => {
    const relayerFeeAmount = new BigNumber(convertHexToDecimal(trade.value || '0x0'));
    let relayerFeeInNative = calcTokenAmount(relayerFeeAmount, 18);
    // Subtract srcAmount and other fees from trade value if srcAsset is native
    if (isNativeAddress(quote.srcAsset.address)) {
        const sentAmountInNative = calcSentAmount(quote, {
            exchangeRate,
            usdExchangeRate,
        }).amount;
        relayerFeeInNative = relayerFeeInNative.minus(sentAmountInNative);
    }
    return {
        amount: relayerFeeInNative,
        valueInCurrency: exchangeRate
            ? relayerFeeInNative.times(exchangeRate)
            : null,
        usd: usdExchangeRate ? relayerFeeInNative.times(usdExchangeRate) : null,
    };
};
const calcTotalGasFee = ({ approvalGasLimit, tradeGasLimit, l1GasFeesInHexWei, feePerGasInDecGwei, priorityFeePerGasInDecGwei, nativeToDisplayCurrencyExchangeRate, nativeToUsdExchangeRate, }) => {
    const totalGasLimitInDec = new BigNumber(tradeGasLimit?.toString() ?? '0').plus(approvalGasLimit?.toString() ?? '0');
    const totalFeePerGasInDecGwei = new BigNumber(feePerGasInDecGwei).plus(priorityFeePerGasInDecGwei);
    const l1GasFeesInDecGWei = weiHexToGweiDec(toHex(l1GasFeesInHexWei ?? '0'));
    const gasFeesInDecGwei = totalGasLimitInDec
        .times(totalFeePerGasInDecGwei)
        .plus(l1GasFeesInDecGWei);
    const gasFeesInDecEth = gasFeesInDecGwei.times(new BigNumber(10).pow(-9));
    const gasFeesInDisplayCurrency = nativeToDisplayCurrencyExchangeRate
        ? gasFeesInDecEth.times(nativeToDisplayCurrencyExchangeRate.toString())
        : null;
    const gasFeesInUSD = nativeToUsdExchangeRate
        ? gasFeesInDecEth.times(nativeToUsdExchangeRate.toString())
        : null;
    return {
        amount: gasFeesInDecEth.toString(),
        valueInCurrency: gasFeesInDisplayCurrency?.toString() ?? null,
        usd: gasFeesInUSD?.toString() ?? null,
    };
};
export const calcEstimatedAndMaxTotalGasFee = ({ bridgeQuote: { approval, trade, l1GasFeesInHexWei }, estimatedBaseFeeInDecGwei, maxFeePerGasInDecGwei, maxPriorityFeePerGasInDecGwei, exchangeRate: nativeToDisplayCurrencyExchangeRate, usdExchangeRate: nativeToUsdExchangeRate, }) => {
    // Estimated gas fees spent after receiving refunds, this is shown to the user
    const { amount: amountEffective, valueInCurrency: valueInCurrencyEffective, usd: usdEffective, } = calcTotalGasFee({
        // Fallback to gasLimit if effectiveGas is not available
        approvalGasLimit: approval?.effectiveGas ?? approval?.gasLimit,
        tradeGasLimit: trade?.effectiveGas ?? trade?.gasLimit,
        l1GasFeesInHexWei,
        feePerGasInDecGwei: estimatedBaseFeeInDecGwei,
        priorityFeePerGasInDecGwei: maxPriorityFeePerGasInDecGwei,
        nativeToDisplayCurrencyExchangeRate,
        nativeToUsdExchangeRate,
    });
    // Estimated total gas fee, including refunded fees (medium)
    const { amount, valueInCurrency, usd } = calcTotalGasFee({
        approvalGasLimit: approval?.gasLimit,
        tradeGasLimit: trade?.gasLimit,
        l1GasFeesInHexWei,
        feePerGasInDecGwei: estimatedBaseFeeInDecGwei,
        priorityFeePerGasInDecGwei: maxPriorityFeePerGasInDecGwei,
        nativeToDisplayCurrencyExchangeRate,
        nativeToUsdExchangeRate,
    });
    // Max gas fee (high), used to disable submission of the transaction
    const { amount: amountMax, valueInCurrency: valueInCurrencyMax, usd: usdMax, } = calcTotalGasFee({
        approvalGasLimit: approval?.gasLimit,
        tradeGasLimit: trade?.gasLimit,
        l1GasFeesInHexWei,
        feePerGasInDecGwei: maxFeePerGasInDecGwei,
        priorityFeePerGasInDecGwei: maxPriorityFeePerGasInDecGwei,
        nativeToDisplayCurrencyExchangeRate,
        nativeToUsdExchangeRate,
    });
    return {
        effective: {
            amount: amountEffective,
            valueInCurrency: valueInCurrencyEffective,
            usd: usdEffective,
        },
        total: {
            amount,
            valueInCurrency,
            usd,
        },
        max: {
            amount: amountMax,
            valueInCurrency: valueInCurrencyMax,
            usd: usdMax,
        },
    };
};
/**
 * Calculates the total estimated network fees for the bridge transaction
 *
 * @param gasFee - The gas fee for the bridge transaction
 * @param gasFee.effective - The fee to display to the user. If not available, this is equal to the gasLimit (total)
 * @param relayerFee - The relayer fee paid to bridge providers
 * @returns The total estimated network fee for the bridge transaction, including the relayer fee paid to bridge providers
 */
export const calcTotalEstimatedNetworkFee = ({ effective: gasFeeToDisplay, }, relayerFee) => {
    return {
        amount: new BigNumber(gasFeeToDisplay?.amount ?? '0')
            .plus(relayerFee.amount)
            .toString(),
        valueInCurrency: gasFeeToDisplay?.valueInCurrency
            ? new BigNumber(gasFeeToDisplay.valueInCurrency)
                .plus(relayerFee.valueInCurrency || '0')
                .toString()
            : null,
        usd: gasFeeToDisplay?.usd
            ? new BigNumber(gasFeeToDisplay.usd)
                .plus(relayerFee.usd || '0')
                .toString()
            : null,
    };
};
export const calcTotalMaxNetworkFee = (gasFee, relayerFee) => {
    return {
        amount: new BigNumber(gasFee.max.amount).plus(relayerFee.amount).toString(),
        valueInCurrency: gasFee.max.valueInCurrency
            ? new BigNumber(gasFee.max.valueInCurrency)
                .plus(relayerFee.valueInCurrency || '0')
                .toString()
            : null,
        usd: gasFee.max.usd
            ? new BigNumber(gasFee.max.usd).plus(relayerFee.usd || '0').toString()
            : null,
    };
};
// Gas is included for some swap quotes and this is the value displayed in the client
export const calcIncludedTxFees = ({ gasIncluded, gasIncluded7702, srcAsset, feeData: { txFee } }, srcTokenExchangeRate, destTokenExchangeRate) => {
    if (!txFee || !(gasIncluded || gasIncluded7702)) {
        return null;
    }
    // Use exchange rate of the token that is being used to pay for the transaction
    const { exchangeRate, usdExchangeRate } = txFee.asset.assetId === srcAsset.assetId
        ? srcTokenExchangeRate
        : destTokenExchangeRate;
    const normalizedTxFeeAmount = calcTokenAmount(txFee.amount, txFee.asset.decimals);
    return {
        amount: normalizedTxFeeAmount.toString(),
        valueInCurrency: exchangeRate
            ? normalizedTxFeeAmount.times(exchangeRate).toString()
            : null,
        usd: usdExchangeRate
            ? normalizedTxFeeAmount.times(usdExchangeRate).toString()
            : null,
    };
};
export const calcAdjustedReturn = (toTokenAmount, totalEstimatedNetworkFee, { feeData: { txFee }, destAsset: { assetId: destAssetId } }) => {
    // If gas is included and is taken from the dest token, don't subtract network fee from return
    if (txFee?.asset?.assetId === destAssetId) {
        return {
            valueInCurrency: toTokenAmount.valueInCurrency,
            usd: toTokenAmount.usd,
        };
    }
    return {
        valueInCurrency: toTokenAmount.valueInCurrency && totalEstimatedNetworkFee.valueInCurrency
            ? new BigNumber(toTokenAmount.valueInCurrency)
                .minus(totalEstimatedNetworkFee.valueInCurrency)
                .toString()
            : null,
        usd: toTokenAmount.usd && totalEstimatedNetworkFee.usd
            ? new BigNumber(toTokenAmount.usd)
                .minus(totalEstimatedNetworkFee.usd)
                .toString()
            : null,
    };
};
export const calcSwapRate = (sentAmount, destTokenAmount) => new BigNumber(destTokenAmount).div(sentAmount).toString();
export const calcCost = (adjustedReturn, sentAmount) => ({
    valueInCurrency: adjustedReturn.valueInCurrency && sentAmount.valueInCurrency
        ? new BigNumber(sentAmount.valueInCurrency)
            .minus(adjustedReturn.valueInCurrency)
            .toString()
        : null,
    usd: adjustedReturn.usd && sentAmount.usd
        ? new BigNumber(sentAmount.usd).minus(adjustedReturn.usd).toString()
        : null,
});
/**
 * Calculates the slippage absolute value percentage based on the adjusted return and sent amount.
 *
 * @param adjustedReturn - Adjusted return value
 * @param sentAmount - Sent amount value
 * @returns the slippage in percentage
 */
export const calcSlippagePercentage = (adjustedReturn, sentAmount) => {
    const cost = calcCost(adjustedReturn, sentAmount);
    if (cost.valueInCurrency && sentAmount.valueInCurrency) {
        return new BigNumber(cost.valueInCurrency)
            .div(sentAmount.valueInCurrency)
            .times(100)
            .abs()
            .toString();
    }
    if (cost.usd && sentAmount.usd) {
        return new BigNumber(cost.usd)
            .div(sentAmount.usd)
            .times(100)
            .abs()
            .toString();
    }
    return null;
};
export const formatEtaInMinutes = (estimatedProcessingTimeInSeconds) => {
    if (estimatedProcessingTimeInSeconds < 60) {
        return `< 1`;
    }
    return (estimatedProcessingTimeInSeconds / 60).toFixed();
};
//# sourceMappingURL=quote.mjs.map