import type { RemoteFeatureFlagControllerState } from "@metamask/remote-feature-flag-controller";
import type { FeatureFlagsPlatformConfig } from "../types.mjs";
export declare const formatFeatureFlags: (bridgeFeatureFlags: FeatureFlagsPlatformConfig) => {
    chains: {};
    support: boolean;
    refreshRate: number;
    minimumVersion: string;
    maxRefreshCount: number;
    priceImpactThreshold?: {
        normal: number;
        gasless: number;
    } | undefined;
    quoteRequestOverrides?: Record<import("./validators.mjs").FeatureId, {
        aggIds?: string[] | undefined;
        bridgeIds?: string[] | undefined;
        noFee?: boolean | undefined;
    } | undefined> | undefined;
};
export declare const processFeatureFlags: (bridgeFeatureFlags: unknown) => FeatureFlagsPlatformConfig;
/**
 * Gets the bridge feature flags from the remote feature flag controller
 *
 * @param messenger - Any messenger with access to RemoteFeatureFlagController:getState
 * @returns The bridge feature flags
 */
export declare function getBridgeFeatureFlags<T extends {
    call(action: 'RemoteFeatureFlagController:getState'): RemoteFeatureFlagControllerState;
}>(messenger: T): FeatureFlagsPlatformConfig;
//# sourceMappingURL=feature-flags.d.mts.map