export declare enum FeeType {
    METABRIDGE = "metabridge",
    REFUEL = "refuel",
    TX_FEE = "txFee"
}
export declare enum FeatureId {
    PERPS = "perps"
}
export declare enum ActionTypes {
    BRIDGE = "bridge",
    SWAP = "swap",
    REFUEL = "refuel"
}
export declare const truthyString: (s: string) => boolean;
export declare const BridgeAssetSchema: import("@metamask/superstruct").Struct<{
    symbol: string;
    address: string;
    name: string;
    chainId: number;
    decimals: number;
    assetId: `${string}:${string}/${string}:${string}`;
    iconUrl?: string | null | undefined;
    icon?: string | null | undefined;
}, {
    /**
     * The chainId of the token
     */
    chainId: import("@metamask/superstruct").Struct<number, null>;
    /**
     * An address that the metaswap-api recognizes as the default token
     */
    address: import("@metamask/superstruct").Struct<string, null>;
    /**
     * The assetId of the token
     */
    assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
    /**
     * The symbol of token object
     */
    symbol: import("@metamask/superstruct").Struct<string, null>;
    /**
     * The name for the network
     */
    name: import("@metamask/superstruct").Struct<string, null>;
    decimals: import("@metamask/superstruct").Struct<number, null>;
    /**
     * URL for token icon
     */
    icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
    /**
     * URL for token icon
     */
    iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
}>;
export declare const ChainConfigurationSchema: import("@metamask/superstruct").Struct<{
    isActiveSrc: boolean;
    isActiveDest: boolean;
    refreshRate?: number | undefined;
    topAssets?: string[] | undefined;
    stablecoins?: string[] | undefined;
    isUnifiedUIEnabled?: boolean | undefined;
    isSingleSwapBridgeButtonEnabled?: boolean | undefined;
    isGaslessSwapEnabled?: boolean | undefined;
    noFeeAssets?: string[] | undefined;
}, {
    isActiveSrc: import("@metamask/superstruct").Struct<boolean, null>;
    isActiveDest: import("@metamask/superstruct").Struct<boolean, null>;
    refreshRate: import("@metamask/superstruct").Struct<number | undefined, null>;
    topAssets: import("@metamask/superstruct").Struct<string[] | undefined, import("@metamask/superstruct").Struct<string, null>>;
    stablecoins: import("@metamask/superstruct").Struct<string[] | undefined, import("@metamask/superstruct").Struct<string, null>>;
    isUnifiedUIEnabled: import("@metamask/superstruct").Struct<boolean | undefined, null>;
    isSingleSwapBridgeButtonEnabled: import("@metamask/superstruct").Struct<boolean | undefined, null>;
    isGaslessSwapEnabled: import("@metamask/superstruct").Struct<boolean | undefined, null>;
    noFeeAssets: import("@metamask/superstruct").Struct<string[] | undefined, import("@metamask/superstruct").Struct<string, null>>;
}>;
export declare const PriceImpactThresholdSchema: import("@metamask/superstruct").Struct<{
    normal: number;
    gasless: number;
}, {
    gasless: import("@metamask/superstruct").Struct<number, null>;
    normal: import("@metamask/superstruct").Struct<number, null>;
}>;
/**
 * This is the schema for the feature flags response from the RemoteFeatureFlagController
 */
export declare const PlatformConfigSchema: import("@metamask/superstruct").Struct<{
    support: boolean;
    chains: Record<string, {
        isActiveSrc: boolean;
        isActiveDest: boolean;
        refreshRate?: number | undefined;
        topAssets?: string[] | undefined;
        stablecoins?: string[] | undefined;
        isUnifiedUIEnabled?: boolean | undefined;
        isSingleSwapBridgeButtonEnabled?: boolean | undefined;
        isGaslessSwapEnabled?: boolean | undefined;
        noFeeAssets?: string[] | undefined;
    }>;
    refreshRate: number;
    minimumVersion: string;
    maxRefreshCount: number;
    priceImpactThreshold?: {
        normal: number;
        gasless: number;
    } | undefined;
    quoteRequestOverrides?: Record<FeatureId, {
        aggIds?: string[] | undefined;
        bridgeIds?: string[] | undefined;
        noFee?: boolean | undefined;
    } | undefined> | undefined;
}, {
    priceImpactThreshold: import("@metamask/superstruct").Struct<{
        normal: number;
        gasless: number;
    } | undefined, {
        gasless: import("@metamask/superstruct").Struct<number, null>;
        normal: import("@metamask/superstruct").Struct<number, null>;
    }>;
    quoteRequestOverrides: import("@metamask/superstruct").Struct<Record<FeatureId, {
        aggIds?: string[] | undefined;
        bridgeIds?: string[] | undefined;
        noFee?: boolean | undefined;
    } | undefined> | undefined, null>;
    minimumVersion: import("@metamask/superstruct").Struct<string, null>;
    refreshRate: import("@metamask/superstruct").Struct<number, null>;
    maxRefreshCount: import("@metamask/superstruct").Struct<number, null>;
    support: import("@metamask/superstruct").Struct<boolean, null>;
    chains: import("@metamask/superstruct").Struct<Record<string, {
        isActiveSrc: boolean;
        isActiveDest: boolean;
        refreshRate?: number | undefined;
        topAssets?: string[] | undefined;
        stablecoins?: string[] | undefined;
        isUnifiedUIEnabled?: boolean | undefined;
        isSingleSwapBridgeButtonEnabled?: boolean | undefined;
        isGaslessSwapEnabled?: boolean | undefined;
        noFeeAssets?: string[] | undefined;
    }>, null>;
}>;
export declare const validateFeatureFlagsResponse: (data: unknown) => data is {
    support: boolean;
    chains: Record<string, {
        isActiveSrc: boolean;
        isActiveDest: boolean;
        refreshRate?: number | undefined;
        topAssets?: string[] | undefined;
        stablecoins?: string[] | undefined;
        isUnifiedUIEnabled?: boolean | undefined;
        isSingleSwapBridgeButtonEnabled?: boolean | undefined;
        isGaslessSwapEnabled?: boolean | undefined;
        noFeeAssets?: string[] | undefined;
    }>;
    refreshRate: number;
    minimumVersion: string;
    maxRefreshCount: number;
    priceImpactThreshold?: {
        normal: number;
        gasless: number;
    } | undefined;
    quoteRequestOverrides?: Record<FeatureId, {
        aggIds?: string[] | undefined;
        bridgeIds?: string[] | undefined;
        noFee?: boolean | undefined;
    } | undefined> | undefined;
};
export declare const validateSwapsTokenObject: (data: unknown) => data is {
    symbol: string;
    address: string;
    name: string;
    chainId: number;
    decimals: number;
    assetId: `${string}:${string}/${string}:${string}`;
    iconUrl?: string | null | undefined;
    icon?: string | null | undefined;
};
export declare const FeeDataSchema: import("@metamask/superstruct").Struct<{
    amount: string;
    asset: {
        symbol: string;
        address: string;
        name: string;
        chainId: number;
        decimals: number;
        assetId: `${string}:${string}/${string}:${string}`;
        iconUrl?: string | null | undefined;
        icon?: string | null | undefined;
    };
}, {
    amount: import("@metamask/superstruct").Struct<string, null>;
    asset: import("@metamask/superstruct").Struct<{
        symbol: string;
        address: string;
        name: string;
        chainId: number;
        decimals: number;
        assetId: `${string}:${string}/${string}:${string}`;
        iconUrl?: string | null | undefined;
        icon?: string | null | undefined;
    }, {
        /**
         * The chainId of the token
         */
        chainId: import("@metamask/superstruct").Struct<number, null>;
        /**
         * An address that the metaswap-api recognizes as the default token
         */
        address: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The assetId of the token
         */
        assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
        /**
         * The symbol of token object
         */
        symbol: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The name for the network
         */
        name: import("@metamask/superstruct").Struct<string, null>;
        decimals: import("@metamask/superstruct").Struct<number, null>;
        /**
         * URL for token icon
         */
        icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        /**
         * URL for token icon
         */
        iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
    }>;
}>;
export declare const ProtocolSchema: import("@metamask/superstruct").Struct<{
    name: string;
    displayName?: string | undefined;
    icon?: string | undefined;
}, {
    name: import("@metamask/superstruct").Struct<string, null>;
    displayName: import("@metamask/superstruct").Struct<string | undefined, null>;
    icon: import("@metamask/superstruct").Struct<string | undefined, null>;
}>;
export declare const StepSchema: import("@metamask/superstruct").Struct<{
    action: ActionTypes;
    protocol: {
        name: string;
        displayName?: string | undefined;
        icon?: string | undefined;
    };
    srcChainId: number;
    srcAsset: {
        symbol: string;
        address: string;
        name: string;
        chainId: number;
        decimals: number;
        assetId: `${string}:${string}/${string}:${string}`;
        iconUrl?: string | null | undefined;
        icon?: string | null | undefined;
    };
    destAsset: {
        symbol: string;
        address: string;
        name: string;
        chainId: number;
        decimals: number;
        assetId: `${string}:${string}/${string}:${string}`;
        iconUrl?: string | null | undefined;
        icon?: string | null | undefined;
    };
    srcAmount: string;
    destAmount: string;
    destChainId?: number | undefined;
}, {
    action: import("@metamask/superstruct").Struct<ActionTypes, {
        bridge: ActionTypes.BRIDGE;
        swap: ActionTypes.SWAP;
        refuel: ActionTypes.REFUEL;
    }>;
    srcChainId: import("@metamask/superstruct").Struct<number, null>;
    destChainId: import("@metamask/superstruct").Struct<number | undefined, null>;
    srcAsset: import("@metamask/superstruct").Struct<{
        symbol: string;
        address: string;
        name: string;
        chainId: number;
        decimals: number;
        assetId: `${string}:${string}/${string}:${string}`;
        iconUrl?: string | null | undefined;
        icon?: string | null | undefined;
    }, {
        /**
         * The chainId of the token
         */
        chainId: import("@metamask/superstruct").Struct<number, null>;
        /**
         * An address that the metaswap-api recognizes as the default token
         */
        address: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The assetId of the token
         */
        assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
        /**
         * The symbol of token object
         */
        symbol: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The name for the network
         */
        name: import("@metamask/superstruct").Struct<string, null>;
        decimals: import("@metamask/superstruct").Struct<number, null>;
        /**
         * URL for token icon
         */
        icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        /**
         * URL for token icon
         */
        iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
    }>;
    destAsset: import("@metamask/superstruct").Struct<{
        symbol: string;
        address: string;
        name: string;
        chainId: number;
        decimals: number;
        assetId: `${string}:${string}/${string}:${string}`;
        iconUrl?: string | null | undefined;
        icon?: string | null | undefined;
    }, {
        /**
         * The chainId of the token
         */
        chainId: import("@metamask/superstruct").Struct<number, null>;
        /**
         * An address that the metaswap-api recognizes as the default token
         */
        address: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The assetId of the token
         */
        assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
        /**
         * The symbol of token object
         */
        symbol: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The name for the network
         */
        name: import("@metamask/superstruct").Struct<string, null>;
        decimals: import("@metamask/superstruct").Struct<number, null>;
        /**
         * URL for token icon
         */
        icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        /**
         * URL for token icon
         */
        iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
    }>;
    srcAmount: import("@metamask/superstruct").Struct<string, null>;
    destAmount: import("@metamask/superstruct").Struct<string, null>;
    protocol: import("@metamask/superstruct").Struct<{
        name: string;
        displayName?: string | undefined;
        icon?: string | undefined;
    }, {
        name: import("@metamask/superstruct").Struct<string, null>;
        displayName: import("@metamask/superstruct").Struct<string | undefined, null>;
        icon: import("@metamask/superstruct").Struct<string | undefined, null>;
    }>;
}>;
export declare const QuoteSchema: import("@metamask/superstruct").Struct<{
    srcChainId: number;
    destChainId: number;
    srcAsset: {
        symbol: string;
        address: string;
        name: string;
        chainId: number;
        decimals: number;
        assetId: `${string}:${string}/${string}:${string}`;
        iconUrl?: string | null | undefined;
        icon?: string | null | undefined;
    };
    destAsset: {
        symbol: string;
        address: string;
        name: string;
        chainId: number;
        decimals: number;
        assetId: `${string}:${string}/${string}:${string}`;
        iconUrl?: string | null | undefined;
        icon?: string | null | undefined;
    };
    requestId: string;
    srcTokenAmount: string;
    destTokenAmount: string;
    minDestTokenAmount: string;
    feeData: {
        metabridge: {
            amount: string;
            asset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
        };
        txFee?: ({
            amount: string;
            asset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
        } & {
            maxPriorityFeePerGas: string;
            maxFeePerGas: string;
        }) | undefined;
    };
    bridgeId: string;
    bridges: string[];
    steps: {
        action: ActionTypes;
        protocol: {
            name: string;
            displayName?: string | undefined;
            icon?: string | undefined;
        };
        srcChainId: number;
        srcAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        destAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        srcAmount: string;
        destAmount: string;
        destChainId?: number | undefined;
    }[];
    refuel?: {
        action: ActionTypes;
        protocol: {
            name: string;
            displayName?: string | undefined;
            icon?: string | undefined;
        };
        srcChainId: number;
        srcAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        destAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        srcAmount: string;
        destAmount: string;
        destChainId?: number | undefined;
    } | undefined;
    gasIncluded?: boolean | undefined;
    gasIncluded7702?: boolean | undefined;
    priceData?: {
        totalFromAmountUsd?: string | undefined;
        totalToAmountUsd?: string | undefined;
        priceImpact?: string | undefined;
        totalFeeAmountUsd?: string | undefined;
    } | undefined;
}, {
    requestId: import("@metamask/superstruct").Struct<string, null>;
    srcChainId: import("@metamask/superstruct").Struct<number, null>;
    srcAsset: import("@metamask/superstruct").Struct<{
        symbol: string;
        address: string;
        name: string;
        chainId: number;
        decimals: number;
        assetId: `${string}:${string}/${string}:${string}`;
        iconUrl?: string | null | undefined;
        icon?: string | null | undefined;
    }, {
        /**
         * The chainId of the token
         */
        chainId: import("@metamask/superstruct").Struct<number, null>;
        /**
         * An address that the metaswap-api recognizes as the default token
         */
        address: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The assetId of the token
         */
        assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
        /**
         * The symbol of token object
         */
        symbol: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The name for the network
         */
        name: import("@metamask/superstruct").Struct<string, null>;
        decimals: import("@metamask/superstruct").Struct<number, null>;
        /**
         * URL for token icon
         */
        icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        /**
         * URL for token icon
         */
        iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
    }>;
    /**
     * The amount sent, in atomic amount: amount sent - fees
     * Some tokens have a fee of 0, so sometimes it's equal to amount sent
     */
    srcTokenAmount: import("@metamask/superstruct").Struct<string, null>;
    destChainId: import("@metamask/superstruct").Struct<number, null>;
    destAsset: import("@metamask/superstruct").Struct<{
        symbol: string;
        address: string;
        name: string;
        chainId: number;
        decimals: number;
        assetId: `${string}:${string}/${string}:${string}`;
        iconUrl?: string | null | undefined;
        icon?: string | null | undefined;
    }, {
        /**
         * The chainId of the token
         */
        chainId: import("@metamask/superstruct").Struct<number, null>;
        /**
         * An address that the metaswap-api recognizes as the default token
         */
        address: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The assetId of the token
         */
        assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
        /**
         * The symbol of token object
         */
        symbol: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The name for the network
         */
        name: import("@metamask/superstruct").Struct<string, null>;
        decimals: import("@metamask/superstruct").Struct<number, null>;
        /**
         * URL for token icon
         */
        icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        /**
         * URL for token icon
         */
        iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
    }>;
    /**
     * The amount received, in atomic amount
     */
    destTokenAmount: import("@metamask/superstruct").Struct<string, null>;
    /**
     * The minimum amount that will be received, in atomic amount
     */
    minDestTokenAmount: import("@metamask/superstruct").Struct<string, null>;
    feeData: import("@metamask/superstruct").Struct<{
        metabridge: {
            amount: string;
            asset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
        };
        txFee?: ({
            amount: string;
            asset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
        } & {
            maxPriorityFeePerGas: string;
            maxFeePerGas: string;
        }) | undefined;
    }, {
        metabridge: import("@metamask/superstruct").Struct<{
            amount: string;
            asset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
        }, {
            amount: import("@metamask/superstruct").Struct<string, null>;
            asset: import("@metamask/superstruct").Struct<{
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            }, {
                /**
                 * The chainId of the token
                 */
                chainId: import("@metamask/superstruct").Struct<number, null>;
                /**
                 * An address that the metaswap-api recognizes as the default token
                 */
                address: import("@metamask/superstruct").Struct<string, null>;
                /**
                 * The assetId of the token
                 */
                assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
                /**
                 * The symbol of token object
                 */
                symbol: import("@metamask/superstruct").Struct<string, null>;
                /**
                 * The name for the network
                 */
                name: import("@metamask/superstruct").Struct<string, null>;
                decimals: import("@metamask/superstruct").Struct<number, null>;
                /**
                 * URL for token icon
                 */
                icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
                /**
                 * URL for token icon
                 */
                iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            }>;
        }>;
        /**
         * This is the fee for the swap transaction taken from either the
         * src or dest token if the quote has gas fees included or "gasless"
         */
        txFee: import("@metamask/superstruct").Struct<({
            amount: string;
            asset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
        } & {
            maxPriorityFeePerGas: string;
            maxFeePerGas: string;
        }) | undefined, null>;
    }>;
    gasIncluded: import("@metamask/superstruct").Struct<boolean | undefined, null>;
    /**
     * Whether the quote can use EIP-7702 delegated gasless execution
     */
    gasIncluded7702: import("@metamask/superstruct").Struct<boolean | undefined, null>;
    bridgeId: import("@metamask/superstruct").Struct<string, null>;
    bridges: import("@metamask/superstruct").Struct<string[], import("@metamask/superstruct").Struct<string, null>>;
    steps: import("@metamask/superstruct").Struct<{
        action: ActionTypes;
        protocol: {
            name: string;
            displayName?: string | undefined;
            icon?: string | undefined;
        };
        srcChainId: number;
        srcAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        destAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        srcAmount: string;
        destAmount: string;
        destChainId?: number | undefined;
    }[], import("@metamask/superstruct").Struct<{
        action: ActionTypes;
        protocol: {
            name: string;
            displayName?: string | undefined;
            icon?: string | undefined;
        };
        srcChainId: number;
        srcAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        destAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        srcAmount: string;
        destAmount: string;
        destChainId?: number | undefined;
    }, {
        action: import("@metamask/superstruct").Struct<ActionTypes, {
            bridge: ActionTypes.BRIDGE;
            swap: ActionTypes.SWAP;
            refuel: ActionTypes.REFUEL;
        }>;
        srcChainId: import("@metamask/superstruct").Struct<number, null>;
        destChainId: import("@metamask/superstruct").Struct<number | undefined, null>;
        srcAsset: import("@metamask/superstruct").Struct<{
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        }, {
            /**
             * The chainId of the token
             */
            chainId: import("@metamask/superstruct").Struct<number, null>;
            /**
             * An address that the metaswap-api recognizes as the default token
             */
            address: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The assetId of the token
             */
            assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
            /**
             * The symbol of token object
             */
            symbol: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The name for the network
             */
            name: import("@metamask/superstruct").Struct<string, null>;
            decimals: import("@metamask/superstruct").Struct<number, null>;
            /**
             * URL for token icon
             */
            icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            /**
             * URL for token icon
             */
            iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        }>;
        destAsset: import("@metamask/superstruct").Struct<{
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        }, {
            /**
             * The chainId of the token
             */
            chainId: import("@metamask/superstruct").Struct<number, null>;
            /**
             * An address that the metaswap-api recognizes as the default token
             */
            address: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The assetId of the token
             */
            assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
            /**
             * The symbol of token object
             */
            symbol: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The name for the network
             */
            name: import("@metamask/superstruct").Struct<string, null>;
            decimals: import("@metamask/superstruct").Struct<number, null>;
            /**
             * URL for token icon
             */
            icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            /**
             * URL for token icon
             */
            iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        }>;
        srcAmount: import("@metamask/superstruct").Struct<string, null>;
        destAmount: import("@metamask/superstruct").Struct<string, null>;
        protocol: import("@metamask/superstruct").Struct<{
            name: string;
            displayName?: string | undefined;
            icon?: string | undefined;
        }, {
            name: import("@metamask/superstruct").Struct<string, null>;
            displayName: import("@metamask/superstruct").Struct<string | undefined, null>;
            icon: import("@metamask/superstruct").Struct<string | undefined, null>;
        }>;
    }>>;
    refuel: import("@metamask/superstruct").Struct<{
        action: ActionTypes;
        protocol: {
            name: string;
            displayName?: string | undefined;
            icon?: string | undefined;
        };
        srcChainId: number;
        srcAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        destAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        srcAmount: string;
        destAmount: string;
        destChainId?: number | undefined;
    } | undefined, {
        action: import("@metamask/superstruct").Struct<ActionTypes, {
            bridge: ActionTypes.BRIDGE;
            swap: ActionTypes.SWAP;
            refuel: ActionTypes.REFUEL;
        }>;
        srcChainId: import("@metamask/superstruct").Struct<number, null>;
        destChainId: import("@metamask/superstruct").Struct<number | undefined, null>;
        srcAsset: import("@metamask/superstruct").Struct<{
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        }, {
            /**
             * The chainId of the token
             */
            chainId: import("@metamask/superstruct").Struct<number, null>;
            /**
             * An address that the metaswap-api recognizes as the default token
             */
            address: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The assetId of the token
             */
            assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
            /**
             * The symbol of token object
             */
            symbol: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The name for the network
             */
            name: import("@metamask/superstruct").Struct<string, null>;
            decimals: import("@metamask/superstruct").Struct<number, null>;
            /**
             * URL for token icon
             */
            icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            /**
             * URL for token icon
             */
            iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        }>;
        destAsset: import("@metamask/superstruct").Struct<{
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        }, {
            /**
             * The chainId of the token
             */
            chainId: import("@metamask/superstruct").Struct<number, null>;
            /**
             * An address that the metaswap-api recognizes as the default token
             */
            address: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The assetId of the token
             */
            assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
            /**
             * The symbol of token object
             */
            symbol: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The name for the network
             */
            name: import("@metamask/superstruct").Struct<string, null>;
            decimals: import("@metamask/superstruct").Struct<number, null>;
            /**
             * URL for token icon
             */
            icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            /**
             * URL for token icon
             */
            iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        }>;
        srcAmount: import("@metamask/superstruct").Struct<string, null>;
        destAmount: import("@metamask/superstruct").Struct<string, null>;
        protocol: import("@metamask/superstruct").Struct<{
            name: string;
            displayName?: string | undefined;
            icon?: string | undefined;
        }, {
            name: import("@metamask/superstruct").Struct<string, null>;
            displayName: import("@metamask/superstruct").Struct<string | undefined, null>;
            icon: import("@metamask/superstruct").Struct<string | undefined, null>;
        }>;
    }>;
    priceData: import("@metamask/superstruct").Struct<{
        totalFromAmountUsd?: string | undefined;
        totalToAmountUsd?: string | undefined;
        priceImpact?: string | undefined;
        totalFeeAmountUsd?: string | undefined;
    } | undefined, {
        totalFromAmountUsd: import("@metamask/superstruct").Struct<string | undefined, null>;
        totalToAmountUsd: import("@metamask/superstruct").Struct<string | undefined, null>;
        priceImpact: import("@metamask/superstruct").Struct<string | undefined, null>;
        totalFeeAmountUsd: import("@metamask/superstruct").Struct<string | undefined, null>;
    }>;
}>;
export declare const TxDataSchema: import("@metamask/superstruct").Struct<{
    data: string;
    value: string;
    to: string;
    from: string;
    gasLimit: number | null;
    chainId: number;
    effectiveGas?: number | undefined;
}, {
    chainId: import("@metamask/superstruct").Struct<number, null>;
    to: import("@metamask/superstruct").Struct<string, null>;
    from: import("@metamask/superstruct").Struct<string, null>;
    value: import("@metamask/superstruct").Struct<string, null>;
    data: import("@metamask/superstruct").Struct<string, null>;
    gasLimit: import("@metamask/superstruct").Struct<number | null, null>;
    effectiveGas: import("@metamask/superstruct").Struct<number | undefined, null>;
}>;
export declare const QuoteResponseSchema: import("@metamask/superstruct").Struct<{
    quote: {
        srcChainId: number;
        destChainId: number;
        srcAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        destAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        requestId: string;
        srcTokenAmount: string;
        destTokenAmount: string;
        minDestTokenAmount: string;
        feeData: {
            metabridge: {
                amount: string;
                asset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
            };
            txFee?: ({
                amount: string;
                asset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
            } & {
                maxPriorityFeePerGas: string;
                maxFeePerGas: string;
            }) | undefined;
        };
        bridgeId: string;
        bridges: string[];
        steps: {
            action: ActionTypes;
            protocol: {
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            };
            srcChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            srcAmount: string;
            destAmount: string;
            destChainId?: number | undefined;
        }[];
        refuel?: {
            action: ActionTypes;
            protocol: {
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            };
            srcChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            srcAmount: string;
            destAmount: string;
            destChainId?: number | undefined;
        } | undefined;
        gasIncluded?: boolean | undefined;
        gasIncluded7702?: boolean | undefined;
        priceData?: {
            totalFromAmountUsd?: string | undefined;
            totalToAmountUsd?: string | undefined;
            priceImpact?: string | undefined;
            totalFeeAmountUsd?: string | undefined;
        } | undefined;
    };
    estimatedProcessingTimeInSeconds: number;
    trade: string | {
        data: string;
        value: string;
        to: string;
        from: string;
        gasLimit: number | null;
        chainId: number;
        effectiveGas?: number | undefined;
    };
    approval?: {
        data: string;
        value: string;
        to: string;
        from: string;
        gasLimit: number | null;
        chainId: number;
        effectiveGas?: number | undefined;
    } | undefined;
}, {
    quote: import("@metamask/superstruct").Struct<{
        srcChainId: number;
        destChainId: number;
        srcAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        destAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        requestId: string;
        srcTokenAmount: string;
        destTokenAmount: string;
        minDestTokenAmount: string;
        feeData: {
            metabridge: {
                amount: string;
                asset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
            };
            txFee?: ({
                amount: string;
                asset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
            } & {
                maxPriorityFeePerGas: string;
                maxFeePerGas: string;
            }) | undefined;
        };
        bridgeId: string;
        bridges: string[];
        steps: {
            action: ActionTypes;
            protocol: {
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            };
            srcChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            srcAmount: string;
            destAmount: string;
            destChainId?: number | undefined;
        }[];
        refuel?: {
            action: ActionTypes;
            protocol: {
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            };
            srcChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            srcAmount: string;
            destAmount: string;
            destChainId?: number | undefined;
        } | undefined;
        gasIncluded?: boolean | undefined;
        gasIncluded7702?: boolean | undefined;
        priceData?: {
            totalFromAmountUsd?: string | undefined;
            totalToAmountUsd?: string | undefined;
            priceImpact?: string | undefined;
            totalFeeAmountUsd?: string | undefined;
        } | undefined;
    }, {
        requestId: import("@metamask/superstruct").Struct<string, null>;
        srcChainId: import("@metamask/superstruct").Struct<number, null>;
        srcAsset: import("@metamask/superstruct").Struct<{
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        }, {
            /**
             * The chainId of the token
             */
            chainId: import("@metamask/superstruct").Struct<number, null>;
            /**
             * An address that the metaswap-api recognizes as the default token
             */
            address: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The assetId of the token
             */
            assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
            /**
             * The symbol of token object
             */
            symbol: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The name for the network
             */
            name: import("@metamask/superstruct").Struct<string, null>;
            decimals: import("@metamask/superstruct").Struct<number, null>;
            /**
             * URL for token icon
             */
            icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            /**
             * URL for token icon
             */
            iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        }>;
        /**
         * The amount sent, in atomic amount: amount sent - fees
         * Some tokens have a fee of 0, so sometimes it's equal to amount sent
         */
        srcTokenAmount: import("@metamask/superstruct").Struct<string, null>;
        destChainId: import("@metamask/superstruct").Struct<number, null>;
        destAsset: import("@metamask/superstruct").Struct<{
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        }, {
            /**
             * The chainId of the token
             */
            chainId: import("@metamask/superstruct").Struct<number, null>;
            /**
             * An address that the metaswap-api recognizes as the default token
             */
            address: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The assetId of the token
             */
            assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
            /**
             * The symbol of token object
             */
            symbol: import("@metamask/superstruct").Struct<string, null>;
            /**
             * The name for the network
             */
            name: import("@metamask/superstruct").Struct<string, null>;
            decimals: import("@metamask/superstruct").Struct<number, null>;
            /**
             * URL for token icon
             */
            icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            /**
             * URL for token icon
             */
            iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
        }>;
        /**
         * The amount received, in atomic amount
         */
        destTokenAmount: import("@metamask/superstruct").Struct<string, null>;
        /**
         * The minimum amount that will be received, in atomic amount
         */
        minDestTokenAmount: import("@metamask/superstruct").Struct<string, null>;
        feeData: import("@metamask/superstruct").Struct<{
            metabridge: {
                amount: string;
                asset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
            };
            txFee?: ({
                amount: string;
                asset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
            } & {
                maxPriorityFeePerGas: string;
                maxFeePerGas: string;
            }) | undefined;
        }, {
            metabridge: import("@metamask/superstruct").Struct<{
                amount: string;
                asset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
            }, {
                amount: import("@metamask/superstruct").Struct<string, null>;
                asset: import("@metamask/superstruct").Struct<{
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                }, {
                    /**
                     * The chainId of the token
                     */
                    chainId: import("@metamask/superstruct").Struct<number, null>;
                    /**
                     * An address that the metaswap-api recognizes as the default token
                     */
                    address: import("@metamask/superstruct").Struct<string, null>;
                    /**
                     * The assetId of the token
                     */
                    assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
                    /**
                     * The symbol of token object
                     */
                    symbol: import("@metamask/superstruct").Struct<string, null>;
                    /**
                     * The name for the network
                     */
                    name: import("@metamask/superstruct").Struct<string, null>;
                    decimals: import("@metamask/superstruct").Struct<number, null>;
                    /**
                     * URL for token icon
                     */
                    icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
                    /**
                     * URL for token icon
                     */
                    iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
                }>;
            }>;
            /**
             * This is the fee for the swap transaction taken from either the
             * src or dest token if the quote has gas fees included or "gasless"
             */
            txFee: import("@metamask/superstruct").Struct<({
                amount: string;
                asset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
            } & {
                maxPriorityFeePerGas: string;
                maxFeePerGas: string;
            }) | undefined, null>;
        }>;
        gasIncluded: import("@metamask/superstruct").Struct<boolean | undefined, null>;
        /**
         * Whether the quote can use EIP-7702 delegated gasless execution
         */
        gasIncluded7702: import("@metamask/superstruct").Struct<boolean | undefined, null>;
        bridgeId: import("@metamask/superstruct").Struct<string, null>;
        bridges: import("@metamask/superstruct").Struct<string[], import("@metamask/superstruct").Struct<string, null>>;
        steps: import("@metamask/superstruct").Struct<{
            action: ActionTypes;
            protocol: {
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            };
            srcChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            srcAmount: string;
            destAmount: string;
            destChainId?: number | undefined;
        }[], import("@metamask/superstruct").Struct<{
            action: ActionTypes;
            protocol: {
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            };
            srcChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            srcAmount: string;
            destAmount: string;
            destChainId?: number | undefined;
        }, {
            action: import("@metamask/superstruct").Struct<ActionTypes, {
                bridge: ActionTypes.BRIDGE;
                swap: ActionTypes.SWAP;
                refuel: ActionTypes.REFUEL;
            }>;
            srcChainId: import("@metamask/superstruct").Struct<number, null>;
            destChainId: import("@metamask/superstruct").Struct<number | undefined, null>;
            srcAsset: import("@metamask/superstruct").Struct<{
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            }, {
                /**
                 * The chainId of the token
                 */
                chainId: import("@metamask/superstruct").Struct<number, null>;
                /**
                 * An address that the metaswap-api recognizes as the default token
                 */
                address: import("@metamask/superstruct").Struct<string, null>;
                /**
                 * The assetId of the token
                 */
                assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
                /**
                 * The symbol of token object
                 */
                symbol: import("@metamask/superstruct").Struct<string, null>;
                /**
                 * The name for the network
                 */
                name: import("@metamask/superstruct").Struct<string, null>;
                decimals: import("@metamask/superstruct").Struct<number, null>;
                /**
                 * URL for token icon
                 */
                icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
                /**
                 * URL for token icon
                 */
                iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            }>;
            destAsset: import("@metamask/superstruct").Struct<{
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            }, {
                /**
                 * The chainId of the token
                 */
                chainId: import("@metamask/superstruct").Struct<number, null>;
                /**
                 * An address that the metaswap-api recognizes as the default token
                 */
                address: import("@metamask/superstruct").Struct<string, null>;
                /**
                 * The assetId of the token
                 */
                assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
                /**
                 * The symbol of token object
                 */
                symbol: import("@metamask/superstruct").Struct<string, null>;
                /**
                 * The name for the network
                 */
                name: import("@metamask/superstruct").Struct<string, null>;
                decimals: import("@metamask/superstruct").Struct<number, null>;
                /**
                 * URL for token icon
                 */
                icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
                /**
                 * URL for token icon
                 */
                iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            }>;
            srcAmount: import("@metamask/superstruct").Struct<string, null>;
            destAmount: import("@metamask/superstruct").Struct<string, null>;
            protocol: import("@metamask/superstruct").Struct<{
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            }, {
                name: import("@metamask/superstruct").Struct<string, null>;
                displayName: import("@metamask/superstruct").Struct<string | undefined, null>;
                icon: import("@metamask/superstruct").Struct<string | undefined, null>;
            }>;
        }>>;
        refuel: import("@metamask/superstruct").Struct<{
            action: ActionTypes;
            protocol: {
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            };
            srcChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            srcAmount: string;
            destAmount: string;
            destChainId?: number | undefined;
        } | undefined, {
            action: import("@metamask/superstruct").Struct<ActionTypes, {
                bridge: ActionTypes.BRIDGE;
                swap: ActionTypes.SWAP;
                refuel: ActionTypes.REFUEL;
            }>;
            srcChainId: import("@metamask/superstruct").Struct<number, null>;
            destChainId: import("@metamask/superstruct").Struct<number | undefined, null>;
            srcAsset: import("@metamask/superstruct").Struct<{
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            }, {
                /**
                 * The chainId of the token
                 */
                chainId: import("@metamask/superstruct").Struct<number, null>;
                /**
                 * An address that the metaswap-api recognizes as the default token
                 */
                address: import("@metamask/superstruct").Struct<string, null>;
                /**
                 * The assetId of the token
                 */
                assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
                /**
                 * The symbol of token object
                 */
                symbol: import("@metamask/superstruct").Struct<string, null>;
                /**
                 * The name for the network
                 */
                name: import("@metamask/superstruct").Struct<string, null>;
                decimals: import("@metamask/superstruct").Struct<number, null>;
                /**
                 * URL for token icon
                 */
                icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
                /**
                 * URL for token icon
                 */
                iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            }>;
            destAsset: import("@metamask/superstruct").Struct<{
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            }, {
                /**
                 * The chainId of the token
                 */
                chainId: import("@metamask/superstruct").Struct<number, null>;
                /**
                 * An address that the metaswap-api recognizes as the default token
                 */
                address: import("@metamask/superstruct").Struct<string, null>;
                /**
                 * The assetId of the token
                 */
                assetId: import("@metamask/superstruct").Struct<`${string}:${string}/${string}:${string}`, null>;
                /**
                 * The symbol of token object
                 */
                symbol: import("@metamask/superstruct").Struct<string, null>;
                /**
                 * The name for the network
                 */
                name: import("@metamask/superstruct").Struct<string, null>;
                decimals: import("@metamask/superstruct").Struct<number, null>;
                /**
                 * URL for token icon
                 */
                icon: import("@metamask/superstruct").Struct<string | null | undefined, null>;
                /**
                 * URL for token icon
                 */
                iconUrl: import("@metamask/superstruct").Struct<string | null | undefined, null>;
            }>;
            srcAmount: import("@metamask/superstruct").Struct<string, null>;
            destAmount: import("@metamask/superstruct").Struct<string, null>;
            protocol: import("@metamask/superstruct").Struct<{
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            }, {
                name: import("@metamask/superstruct").Struct<string, null>;
                displayName: import("@metamask/superstruct").Struct<string | undefined, null>;
                icon: import("@metamask/superstruct").Struct<string | undefined, null>;
            }>;
        }>;
        priceData: import("@metamask/superstruct").Struct<{
            totalFromAmountUsd?: string | undefined;
            totalToAmountUsd?: string | undefined;
            priceImpact?: string | undefined;
            totalFeeAmountUsd?: string | undefined;
        } | undefined, {
            totalFromAmountUsd: import("@metamask/superstruct").Struct<string | undefined, null>;
            totalToAmountUsd: import("@metamask/superstruct").Struct<string | undefined, null>;
            priceImpact: import("@metamask/superstruct").Struct<string | undefined, null>;
            totalFeeAmountUsd: import("@metamask/superstruct").Struct<string | undefined, null>;
        }>;
    }>;
    estimatedProcessingTimeInSeconds: import("@metamask/superstruct").Struct<number, null>;
    approval: import("@metamask/superstruct").Struct<{
        data: string;
        value: string;
        to: string;
        from: string;
        gasLimit: number | null;
        chainId: number;
        effectiveGas?: number | undefined;
    } | undefined, {
        chainId: import("@metamask/superstruct").Struct<number, null>;
        to: import("@metamask/superstruct").Struct<string, null>;
        from: import("@metamask/superstruct").Struct<string, null>;
        value: import("@metamask/superstruct").Struct<string, null>;
        data: import("@metamask/superstruct").Struct<string, null>;
        gasLimit: import("@metamask/superstruct").Struct<number | null, null>;
        effectiveGas: import("@metamask/superstruct").Struct<number | undefined, null>;
    }>;
    trade: import("@metamask/superstruct").Struct<string | {
        data: string;
        value: string;
        to: string;
        from: string;
        gasLimit: number | null;
        chainId: number;
        effectiveGas?: number | undefined;
    }, null>;
}>;
export declare const validateQuoteResponse: (data: unknown) => data is {
    quote: {
        srcChainId: number;
        destChainId: number;
        srcAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        destAsset: {
            symbol: string;
            address: string;
            name: string;
            chainId: number;
            decimals: number;
            assetId: `${string}:${string}/${string}:${string}`;
            iconUrl?: string | null | undefined;
            icon?: string | null | undefined;
        };
        requestId: string;
        srcTokenAmount: string;
        destTokenAmount: string;
        minDestTokenAmount: string;
        feeData: {
            metabridge: {
                amount: string;
                asset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
            };
            txFee?: ({
                amount: string;
                asset: {
                    symbol: string;
                    address: string;
                    name: string;
                    chainId: number;
                    decimals: number;
                    assetId: `${string}:${string}/${string}:${string}`;
                    iconUrl?: string | null | undefined;
                    icon?: string | null | undefined;
                };
            } & {
                maxPriorityFeePerGas: string;
                maxFeePerGas: string;
            }) | undefined;
        };
        bridgeId: string;
        bridges: string[];
        steps: {
            action: ActionTypes;
            protocol: {
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            };
            srcChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            srcAmount: string;
            destAmount: string;
            destChainId?: number | undefined;
        }[];
        refuel?: {
            action: ActionTypes;
            protocol: {
                name: string;
                displayName?: string | undefined;
                icon?: string | undefined;
            };
            srcChainId: number;
            srcAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            destAsset: {
                symbol: string;
                address: string;
                name: string;
                chainId: number;
                decimals: number;
                assetId: `${string}:${string}/${string}:${string}`;
                iconUrl?: string | null | undefined;
                icon?: string | null | undefined;
            };
            srcAmount: string;
            destAmount: string;
            destChainId?: number | undefined;
        } | undefined;
        gasIncluded?: boolean | undefined;
        gasIncluded7702?: boolean | undefined;
        priceData?: {
            totalFromAmountUsd?: string | undefined;
            totalToAmountUsd?: string | undefined;
            priceImpact?: string | undefined;
            totalFeeAmountUsd?: string | undefined;
        } | undefined;
    };
    estimatedProcessingTimeInSeconds: number;
    trade: string | {
        data: string;
        value: string;
        to: string;
        from: string;
        gasLimit: number | null;
        chainId: number;
        effectiveGas?: number | undefined;
    };
    approval?: {
        data: string;
        value: string;
        to: string;
        from: string;
        gasLimit: number | null;
        chainId: number;
        effectiveGas?: number | undefined;
    } | undefined;
};
//# sourceMappingURL=validators.d.mts.map