import { BigNumber } from "bignumber.js";
import type { BridgeAsset, ExchangeRate, GenericQuoteRequest, L1GasFees, Quote, QuoteMetadata, QuoteResponse, SolanaFees } from "../types.mjs";
export declare const isValidQuoteRequest: (partialRequest: Partial<GenericQuoteRequest>, requireAmount?: boolean) => partialRequest is GenericQuoteRequest;
/**
 * Generates a pseudo-unique string that identifies each quote by aggregator, bridge, and steps
 *
 * @param quote - The quote to generate an identifier for
 * @returns A pseudo-unique string that identifies the quote
 */
export declare const getQuoteIdentifier: (quote: QuoteResponse['quote']) => string;
export declare const calcSolanaTotalNetworkFee: (bridgeQuote: QuoteResponse & SolanaFees, { exchangeRate, usdExchangeRate }: ExchangeRate) => {
    amount: string;
    valueInCurrency: string | null;
    usd: string | null;
};
export declare const calcToAmount: (destTokenAmount: string, destAsset: BridgeAsset, { exchangeRate, usdExchangeRate }: ExchangeRate) => {
    amount: string;
    valueInCurrency: string | null;
    usd: string | null;
};
export declare const calcSentAmount: ({ srcTokenAmount, srcAsset, feeData }: Quote, { exchangeRate, usdExchangeRate }: ExchangeRate) => {
    amount: string;
    valueInCurrency: string | null;
    usd: string | null;
};
export declare const calcRelayerFee: ({ quote, trade }: QuoteResponse, { exchangeRate, usdExchangeRate }: ExchangeRate) => {
    amount: BigNumber;
    valueInCurrency: BigNumber | null;
    usd: BigNumber | null;
};
export declare const calcEstimatedAndMaxTotalGasFee: ({ bridgeQuote: { approval, trade, l1GasFeesInHexWei }, estimatedBaseFeeInDecGwei, maxFeePerGasInDecGwei, maxPriorityFeePerGasInDecGwei, exchangeRate: nativeToDisplayCurrencyExchangeRate, usdExchangeRate: nativeToUsdExchangeRate, }: {
    bridgeQuote: QuoteResponse & L1GasFees;
    estimatedBaseFeeInDecGwei: string;
    maxFeePerGasInDecGwei: string;
    maxPriorityFeePerGasInDecGwei: string;
} & ExchangeRate) => QuoteMetadata['gasFee'];
/**
 * Calculates the total estimated network fees for the bridge transaction
 *
 * @param gasFee - The gas fee for the bridge transaction
 * @param gasFee.effective - The fee to display to the user. If not available, this is equal to the gasLimit (total)
 * @param relayerFee - The relayer fee paid to bridge providers
 * @returns The total estimated network fee for the bridge transaction, including the relayer fee paid to bridge providers
 */
export declare const calcTotalEstimatedNetworkFee: ({ effective: gasFeeToDisplay, }: ReturnType<typeof calcEstimatedAndMaxTotalGasFee>, relayerFee: ReturnType<typeof calcRelayerFee>) => {
    amount: string;
    valueInCurrency: string | null;
    usd: string | null;
};
export declare const calcTotalMaxNetworkFee: (gasFee: ReturnType<typeof calcEstimatedAndMaxTotalGasFee>, relayerFee: ReturnType<typeof calcRelayerFee>) => {
    amount: string;
    valueInCurrency: string | null;
    usd: string | null;
};
export declare const calcIncludedTxFees: ({ gasIncluded, gasIncluded7702, srcAsset, feeData: { txFee } }: Quote, srcTokenExchangeRate: ExchangeRate, destTokenExchangeRate: ExchangeRate) => {
    amount: string;
    valueInCurrency: string | null;
    usd: string | null;
} | null;
export declare const calcAdjustedReturn: (toTokenAmount: ReturnType<typeof calcToAmount>, totalEstimatedNetworkFee: ReturnType<typeof calcTotalEstimatedNetworkFee>, { feeData: { txFee }, destAsset: { assetId: destAssetId } }: Quote) => {
    valueInCurrency: string | null;
    usd: string | null;
};
export declare const calcSwapRate: (sentAmount: string, destTokenAmount: string) => string;
export declare const calcCost: (adjustedReturn: ReturnType<typeof calcAdjustedReturn>, sentAmount: ReturnType<typeof calcSentAmount>) => {
    valueInCurrency: string | null;
    usd: string | null;
};
/**
 * Calculates the slippage absolute value percentage based on the adjusted return and sent amount.
 *
 * @param adjustedReturn - Adjusted return value
 * @param sentAmount - Sent amount value
 * @returns the slippage in percentage
 */
export declare const calcSlippagePercentage: (adjustedReturn: ReturnType<typeof calcAdjustedReturn>, sentAmount: ReturnType<typeof calcSentAmount>) => string | null;
export declare const formatEtaInMinutes: (estimatedProcessingTimeInSeconds: number) => string;
//# sourceMappingURL=quote.d.mts.map