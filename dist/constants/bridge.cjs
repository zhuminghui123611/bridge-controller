"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.METABRIDGE_CHAIN_TO_ADDRESS_MAP = exports.DEFAULT_BRIDGE_CONTROLLER_STATE = exports.DEFAULT_FEATURE_FLAG_CONFIG = exports.BRIDGE_CONTROLLER_NAME = exports.DEFAULT_MAX_REFRESH_COUNT = exports.REFRESH_INTERVAL_MS = exports.BRIDGE_MM_FEE_RATE = exports.BRIDGE_PREFERRED_GAS_ESTIMATE = exports.BRIDGE_QUOTE_MAX_RETURN_DIFFERENCE_PERCENTAGE = exports.BRIDGE_QUOTE_MAX_ETA_SECONDS = exports.METABRIDGE_ETHEREUM_ADDRESS = exports.ETH_USDT_ADDRESS = exports.BridgeClientId = exports.BRIDGE_PROD_API_BASE_URL = exports.BRIDGE_DEV_API_BASE_URL = exports.ALLOWED_BRIDGE_CHAIN_IDS = void 0;
const constants_1 = require("@ethersproject/constants");
const keyring_api_1 = require("@metamask/keyring-api");
const chains_1 = require("./chains.cjs");
exports.ALLOWED_BRIDGE_CHAIN_IDS = [
    chains_1.CHAIN_IDS.MAINNET,
    chains_1.CHAIN_IDS.BSC,
    chains_1.CHAIN_IDS.POLYGON,
    chains_1.CHAIN_IDS.ZKSYNC_ERA,
    chains_1.CHAIN_IDS.AVALANCHE,
    chains_1.CHAIN_IDS.OPTIMISM,
    chains_1.CHAIN_IDS.ARBITRUM,
    chains_1.CHAIN_IDS.LINEA_MAINNET,
    chains_1.CHAIN_IDS.BASE,
    chains_1.CHAIN_IDS.SEI,
    keyring_api_1.SolScope.Mainnet,
    keyring_api_1.BtcScope.Mainnet,
];
exports.BRIDGE_DEV_API_BASE_URL = 'https://bridge.dev-api.cx.metamask.io';
exports.BRIDGE_PROD_API_BASE_URL = 'https://bridge.api.cx.metamask.io';
var BridgeClientId;
(function (BridgeClientId) {
    BridgeClientId["EXTENSION"] = "extension";
    BridgeClientId["MOBILE"] = "mobile";
})(BridgeClientId || (exports.BridgeClientId = BridgeClientId = {}));
exports.ETH_USDT_ADDRESS = '0xdac17f958d2ee523a2206206994597c13d831ec7';
exports.METABRIDGE_ETHEREUM_ADDRESS = '0x0439e60F02a8900a951603950d8D4527f400C3f1';
exports.BRIDGE_QUOTE_MAX_ETA_SECONDS = 60 * 60; // 1 hour
exports.BRIDGE_QUOTE_MAX_RETURN_DIFFERENCE_PERCENTAGE = 0.5; // if a quote returns in x times less return than the best quote, ignore it
exports.BRIDGE_PREFERRED_GAS_ESTIMATE = 'medium';
exports.BRIDGE_MM_FEE_RATE = 0.875;
exports.REFRESH_INTERVAL_MS = 30 * 1000;
exports.DEFAULT_MAX_REFRESH_COUNT = 5;
exports.BRIDGE_CONTROLLER_NAME = 'BridgeController';
exports.DEFAULT_FEATURE_FLAG_CONFIG = {
    minimumVersion: '0.0.0',
    refreshRate: exports.REFRESH_INTERVAL_MS,
    maxRefreshCount: exports.DEFAULT_MAX_REFRESH_COUNT,
    support: false,
    chains: {},
};
exports.DEFAULT_BRIDGE_CONTROLLER_STATE = {
    quoteRequest: {
        srcTokenAddress: constants_1.AddressZero,
    },
    quotesInitialLoadTime: null,
    quotes: [],
    quotesLastFetched: null,
    quotesLoadingStatus: null,
    quoteFetchError: null,
    quotesRefreshCount: 0,
    assetExchangeRates: {},
    minimumBalanceForRentExemptionInLamports: '0',
};
exports.METABRIDGE_CHAIN_TO_ADDRESS_MAP = {
    [chains_1.CHAIN_IDS.MAINNET]: exports.METABRIDGE_ETHEREUM_ADDRESS,
};
//# sourceMappingURL=bridge.cjs.map