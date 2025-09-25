"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateQuoteResponse = exports.QuoteResponseSchema = exports.TxDataSchema = exports.QuoteSchema = exports.StepSchema = exports.ProtocolSchema = exports.FeeDataSchema = exports.validateSwapsTokenObject = exports.validateFeatureFlagsResponse = exports.PlatformConfigSchema = exports.PriceImpactThresholdSchema = exports.ChainConfigurationSchema = exports.BridgeAssetSchema = exports.truthyString = exports.ActionTypes = exports.FeatureId = exports.FeeType = void 0;
const controller_utils_1 = require("@metamask/controller-utils");
const superstruct_1 = require("@metamask/superstruct");
const utils_1 = require("@metamask/utils");
var FeeType;
(function (FeeType) {
    FeeType["METABRIDGE"] = "metabridge";
    FeeType["REFUEL"] = "refuel";
    FeeType["TX_FEE"] = "txFee";
})(FeeType || (exports.FeeType = FeeType = {}));
var FeatureId;
(function (FeatureId) {
    FeatureId["PERPS"] = "perps";
})(FeatureId || (exports.FeatureId = FeatureId = {}));
var ActionTypes;
(function (ActionTypes) {
    ActionTypes["BRIDGE"] = "bridge";
    ActionTypes["SWAP"] = "swap";
    ActionTypes["REFUEL"] = "refuel";
})(ActionTypes || (exports.ActionTypes = ActionTypes = {}));
const HexAddressSchema = (0, superstruct_1.define)('HexAddress', (v) => (0, controller_utils_1.isValidHexAddress)(v, { allowNonPrefixed: false }));
const HexStringSchema = (0, superstruct_1.define)('HexString', (v) => (0, utils_1.isStrictHexString)(v));
const truthyString = (s) => Boolean(s?.length);
exports.truthyString = truthyString;
const TruthyDigitStringSchema = (0, superstruct_1.pattern)((0, superstruct_1.string)(), /^\d+$/u);
const ChainIdSchema = (0, superstruct_1.number)();
exports.BridgeAssetSchema = (0, superstruct_1.type)({
    /**
     * The chainId of the token
     */
    chainId: ChainIdSchema,
    /**
     * An address that the metaswap-api recognizes as the default token
     */
    address: (0, superstruct_1.string)(),
    /**
     * The assetId of the token
     */
    assetId: utils_1.CaipAssetTypeStruct,
    /**
     * The symbol of token object
     */
    symbol: (0, superstruct_1.string)(),
    /**
     * The name for the network
     */
    name: (0, superstruct_1.string)(),
    decimals: (0, superstruct_1.number)(),
    /**
     * URL for token icon
     */
    icon: (0, superstruct_1.optional)((0, superstruct_1.nullable)((0, superstruct_1.string)())),
    /**
     * URL for token icon
     */
    iconUrl: (0, superstruct_1.optional)((0, superstruct_1.nullable)((0, superstruct_1.string)())),
});
exports.ChainConfigurationSchema = (0, superstruct_1.type)({
    isActiveSrc: (0, superstruct_1.boolean)(),
    isActiveDest: (0, superstruct_1.boolean)(),
    refreshRate: (0, superstruct_1.optional)((0, superstruct_1.number)()),
    topAssets: (0, superstruct_1.optional)((0, superstruct_1.array)((0, superstruct_1.string)())),
    stablecoins: (0, superstruct_1.optional)((0, superstruct_1.array)((0, superstruct_1.string)())),
    isUnifiedUIEnabled: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
    isSingleSwapBridgeButtonEnabled: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
    isGaslessSwapEnabled: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
    noFeeAssets: (0, superstruct_1.optional)((0, superstruct_1.array)((0, superstruct_1.string)())),
});
exports.PriceImpactThresholdSchema = (0, superstruct_1.type)({
    gasless: (0, superstruct_1.number)(),
    normal: (0, superstruct_1.number)(),
});
const GenericQuoteRequestSchema = (0, superstruct_1.type)({
    aggIds: (0, superstruct_1.optional)((0, superstruct_1.array)((0, superstruct_1.string)())),
    bridgeIds: (0, superstruct_1.optional)((0, superstruct_1.array)((0, superstruct_1.string)())),
    noFee: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
});
const FeatureIdSchema = (0, superstruct_1.enums)(Object.values(FeatureId));
/**
 * This is the schema for the feature flags response from the RemoteFeatureFlagController
 */
exports.PlatformConfigSchema = (0, superstruct_1.type)({
    priceImpactThreshold: (0, superstruct_1.optional)(exports.PriceImpactThresholdSchema),
    quoteRequestOverrides: (0, superstruct_1.optional)((0, superstruct_1.record)(FeatureIdSchema, (0, superstruct_1.optional)(GenericQuoteRequestSchema))),
    minimumVersion: (0, superstruct_1.string)(),
    refreshRate: (0, superstruct_1.number)(),
    maxRefreshCount: (0, superstruct_1.number)(),
    support: (0, superstruct_1.boolean)(),
    chains: (0, superstruct_1.record)((0, superstruct_1.string)(), exports.ChainConfigurationSchema),
});
const validateFeatureFlagsResponse = (data) => {
    return (0, superstruct_1.is)(data, exports.PlatformConfigSchema);
};
exports.validateFeatureFlagsResponse = validateFeatureFlagsResponse;
const validateSwapsTokenObject = (data) => {
    return (0, superstruct_1.is)(data, exports.BridgeAssetSchema);
};
exports.validateSwapsTokenObject = validateSwapsTokenObject;
exports.FeeDataSchema = (0, superstruct_1.type)({
    amount: TruthyDigitStringSchema,
    asset: exports.BridgeAssetSchema,
});
exports.ProtocolSchema = (0, superstruct_1.type)({
    name: (0, superstruct_1.string)(),
    displayName: (0, superstruct_1.optional)((0, superstruct_1.string)()),
    icon: (0, superstruct_1.optional)((0, superstruct_1.string)()),
});
exports.StepSchema = (0, superstruct_1.type)({
    action: (0, superstruct_1.enums)(Object.values(ActionTypes)),
    srcChainId: ChainIdSchema,
    destChainId: (0, superstruct_1.optional)(ChainIdSchema),
    srcAsset: exports.BridgeAssetSchema,
    destAsset: exports.BridgeAssetSchema,
    srcAmount: (0, superstruct_1.string)(),
    destAmount: (0, superstruct_1.string)(),
    protocol: exports.ProtocolSchema,
});
const RefuelDataSchema = exports.StepSchema;
exports.QuoteSchema = (0, superstruct_1.type)({
    requestId: (0, superstruct_1.string)(),
    srcChainId: ChainIdSchema,
    srcAsset: exports.BridgeAssetSchema,
    /**
     * The amount sent, in atomic amount: amount sent - fees
     * Some tokens have a fee of 0, so sometimes it's equal to amount sent
     */
    srcTokenAmount: (0, superstruct_1.string)(),
    destChainId: ChainIdSchema,
    destAsset: exports.BridgeAssetSchema,
    /**
     * The amount received, in atomic amount
     */
    destTokenAmount: (0, superstruct_1.string)(),
    /**
     * The minimum amount that will be received, in atomic amount
     */
    minDestTokenAmount: (0, superstruct_1.string)(),
    feeData: (0, superstruct_1.type)({
        [FeeType.METABRIDGE]: exports.FeeDataSchema,
        /**
         * This is the fee for the swap transaction taken from either the
         * src or dest token if the quote has gas fees included or "gasless"
         */
        [FeeType.TX_FEE]: (0, superstruct_1.optional)((0, superstruct_1.intersection)([
            exports.FeeDataSchema,
            (0, superstruct_1.type)({
                maxFeePerGas: (0, superstruct_1.string)(),
                maxPriorityFeePerGas: (0, superstruct_1.string)(),
            }),
        ])),
    }),
    gasIncluded: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
    /**
     * Whether the quote can use EIP-7702 delegated gasless execution
     */
    gasIncluded7702: (0, superstruct_1.optional)((0, superstruct_1.boolean)()),
    bridgeId: (0, superstruct_1.string)(),
    bridges: (0, superstruct_1.array)((0, superstruct_1.string)()),
    steps: (0, superstruct_1.array)(exports.StepSchema),
    refuel: (0, superstruct_1.optional)(RefuelDataSchema),
    priceData: (0, superstruct_1.optional)((0, superstruct_1.type)({
        totalFromAmountUsd: (0, superstruct_1.optional)((0, superstruct_1.string)()),
        totalToAmountUsd: (0, superstruct_1.optional)((0, superstruct_1.string)()),
        priceImpact: (0, superstruct_1.optional)((0, superstruct_1.string)()),
        totalFeeAmountUsd: (0, superstruct_1.optional)((0, superstruct_1.string)()),
    })),
});
exports.TxDataSchema = (0, superstruct_1.type)({
    chainId: (0, superstruct_1.number)(),
    to: HexAddressSchema,
    from: HexAddressSchema,
    value: HexStringSchema,
    data: HexStringSchema,
    gasLimit: (0, superstruct_1.nullable)((0, superstruct_1.number)()),
    effectiveGas: (0, superstruct_1.optional)((0, superstruct_1.number)()),
});
exports.QuoteResponseSchema = (0, superstruct_1.type)({
    quote: exports.QuoteSchema,
    estimatedProcessingTimeInSeconds: (0, superstruct_1.number)(),
    approval: (0, superstruct_1.optional)(exports.TxDataSchema),
    trade: (0, superstruct_1.union)([exports.TxDataSchema, (0, superstruct_1.string)()]),
});
const validateQuoteResponse = (data) => {
    (0, superstruct_1.assert)(data, exports.QuoteResponseSchema);
    return true;
};
exports.validateQuoteResponse = validateQuoteResponse;
//# sourceMappingURL=validators.cjs.map