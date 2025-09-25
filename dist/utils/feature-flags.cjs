"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBridgeFeatureFlags = exports.processFeatureFlags = exports.formatFeatureFlags = void 0;
const caip_formatters_1 = require("./caip-formatters.cjs");
const validators_1 = require("./validators.cjs");
const bridge_1 = require("../constants/bridge.cjs");
const formatFeatureFlags = (bridgeFeatureFlags) => {
    const getChainsObj = (chains) => Object.entries(chains).reduce((acc, [chainId, value]) => ({
        ...acc,
        [(0, caip_formatters_1.formatChainIdToCaip)(chainId)]: value,
    }), {});
    return {
        ...bridgeFeatureFlags,
        chains: getChainsObj(bridgeFeatureFlags.chains),
    };
};
exports.formatFeatureFlags = formatFeatureFlags;
const processFeatureFlags = (bridgeFeatureFlags) => {
    if ((0, validators_1.validateFeatureFlagsResponse)(bridgeFeatureFlags)) {
        return (0, exports.formatFeatureFlags)(bridgeFeatureFlags);
    }
    return bridge_1.DEFAULT_FEATURE_FLAG_CONFIG;
};
exports.processFeatureFlags = processFeatureFlags;
/**
 * Gets the bridge feature flags from the remote feature flag controller
 *
 * @param messenger - Any messenger with access to RemoteFeatureFlagController:getState
 * @returns The bridge feature flags
 */
function getBridgeFeatureFlags(messenger) {
    // This will return the bridgeConfig for the current platform even without specifying the platform
    const remoteFeatureFlagControllerState = messenger.call('RemoteFeatureFlagController:getState');
    // bridgeConfigV2 is the feature flag for the mobile app
    // bridgeConfig for Mobile has been deprecated since release of bridge and Solana in 7.46.0 was pushed back
    // and there's no way to turn on bridgeConfig for 7.47.0 without affecting 7.46.0 as well.
    // You will still get bridgeConfig returned from remoteFeatureFlagControllerState but you should use bridgeConfigV2 instead
    // Mobile's bridgeConfig will be permanently serving the disabled variation, so falling back to it in Mobile will be ok
    const rawMobileFlags = remoteFeatureFlagControllerState?.remoteFeatureFlags?.bridgeConfigV2;
    // Extension LaunchDarkly will not have the bridgeConfigV2 field, so we'll continue to use bridgeConfig
    const rawBridgeConfig = remoteFeatureFlagControllerState?.remoteFeatureFlags?.bridgeConfig;
    return (0, exports.processFeatureFlags)(rawMobileFlags || rawBridgeConfig);
}
exports.getBridgeFeatureFlags = getBridgeFeatureFlags;
//# sourceMappingURL=feature-flags.cjs.map