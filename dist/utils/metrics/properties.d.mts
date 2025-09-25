import type { CaipChainId } from "@metamask/utils";
import { MetricsSwapType } from "./constants.mjs";
import type { InputKeys, InputValues } from "./types.mjs";
import type { AccountsControllerState } from "../../../../accounts-controller/src/AccountsController.mjs";
import type { BridgeControllerState, QuoteResponse, TxData } from "../../types.mjs";
import { type GenericQuoteRequest, type QuoteRequest } from "../../types.mjs";
export declare const toInputChangedPropertyKey: Partial<Record<keyof QuoteRequest, InputKeys>>;
export declare const toInputChangedPropertyValue: Partial<Record<keyof typeof toInputChangedPropertyKey, (input_value: Partial<GenericQuoteRequest>) => InputValues[keyof InputValues] | undefined>>;
export declare const getSwapType: (srcChainId?: GenericQuoteRequest['srcChainId'], destChainId?: GenericQuoteRequest['destChainId']) => MetricsSwapType;
export declare const getSwapTypeFromQuote: (quoteRequest: Partial<GenericQuoteRequest>) => MetricsSwapType;
export declare const formatProviderLabel: ({ bridgeId, bridges, }: QuoteResponse<TxData | string>['quote']) => `${string}_${string}`;
export declare const getRequestParams: ({ destChainId, srcTokenAddress, destTokenAddress, }: BridgeControllerState['quoteRequest'], srcChainIdCaip: CaipChainId) => {
    chain_id_source: `${string}:${string}`;
    chain_id_destination: `${string}:${string}` | null;
    token_address_source: `${string}:${string}/${string}:${string}`;
    token_address_destination: `${string}:${string}/${string}:${string}` | null;
};
export declare const isHardwareWallet: (selectedAccount?: AccountsControllerState['internalAccounts']['accounts'][string]) => boolean;
/**
 * @param slippage - The slippage percentage
 * @returns Whether the default slippage was overridden by the user
 *
 * @deprecated This function should not be used. Use {@link selectDefaultSlippagePercentage} instead.
 */
export declare const isCustomSlippage: (slippage: GenericQuoteRequest['slippage']) => boolean;
//# sourceMappingURL=properties.d.mts.map