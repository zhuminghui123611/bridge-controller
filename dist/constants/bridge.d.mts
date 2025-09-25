import { BtcScope, SolScope } from "@metamask/keyring-api";
import type { Hex } from "@metamask/utils";
import type { BridgeControllerState } from "../types.mjs";
export declare const ALLOWED_BRIDGE_CHAIN_IDS: readonly ["0x1", "0x38", "0x89", "0x144", "0xa86a", "0xa", "0xa4b1", "0xe708", "0x2105", "0x531", SolScope.Mainnet, BtcScope.Mainnet];
export type AllowedBridgeChainIds = (typeof ALLOWED_BRIDGE_CHAIN_IDS)[number];
export declare const BRIDGE_DEV_API_BASE_URL = "https://bridge.dev-api.cx.metamask.io";
export declare const BRIDGE_PROD_API_BASE_URL = "https://bridge.api.cx.metamask.io";
export declare enum BridgeClientId {
    EXTENSION = "extension",
    MOBILE = "mobile"
}
export declare const ETH_USDT_ADDRESS = "0xdac17f958d2ee523a2206206994597c13d831ec7";
export declare const METABRIDGE_ETHEREUM_ADDRESS = "0x0439e60F02a8900a951603950d8D4527f400C3f1";
export declare const BRIDGE_QUOTE_MAX_ETA_SECONDS: number;
export declare const BRIDGE_QUOTE_MAX_RETURN_DIFFERENCE_PERCENTAGE = 0.5;
export declare const BRIDGE_PREFERRED_GAS_ESTIMATE = "medium";
export declare const BRIDGE_MM_FEE_RATE = 0.875;
export declare const REFRESH_INTERVAL_MS: number;
export declare const DEFAULT_MAX_REFRESH_COUNT = 5;
export declare const BRIDGE_CONTROLLER_NAME = "BridgeController";
export declare const DEFAULT_FEATURE_FLAG_CONFIG: {
    minimumVersion: string;
    refreshRate: number;
    maxRefreshCount: number;
    support: boolean;
    chains: {};
};
export declare const DEFAULT_BRIDGE_CONTROLLER_STATE: BridgeControllerState;
export declare const METABRIDGE_CHAIN_TO_ADDRESS_MAP: Record<Hex, string>;
//# sourceMappingURL=bridge.d.mts.map