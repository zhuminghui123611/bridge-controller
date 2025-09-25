"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BridgeBackgroundAction = exports.BridgeUserAction = exports.RequestStatus = exports.ChainId = exports.StatusTypes = exports.SortOrder = exports.AssetType = void 0;
/**
 * The types of assets that a user can send
 */
var AssetType;
(function (AssetType) {
    /** The native asset for the current network, such as ETH */
    AssetType["native"] = "NATIVE";
    /** An ERC20 token */
    AssetType["token"] = "TOKEN";
    /** An ERC721 or ERC1155 token. */
    AssetType["NFT"] = "NFT";
    /**
     * A transaction interacting with a contract that isn't a token method
     * interaction will be marked as dealing with an unknown asset type.
     */
    AssetType["unknown"] = "UNKNOWN";
})(AssetType || (exports.AssetType = AssetType = {}));
/**
 * Sort order set by the user
 */
var SortOrder;
(function (SortOrder) {
    SortOrder["COST_ASC"] = "cost_ascending";
    SortOrder["ETA_ASC"] = "time_descending";
})(SortOrder || (exports.SortOrder = SortOrder = {}));
var StatusTypes;
(function (StatusTypes) {
    StatusTypes["UNKNOWN"] = "UNKNOWN";
    StatusTypes["FAILED"] = "FAILED";
    StatusTypes["PENDING"] = "PENDING";
    StatusTypes["COMPLETE"] = "COMPLETE";
})(StatusTypes || (exports.StatusTypes = StatusTypes = {}));
var ChainId;
(function (ChainId) {
    ChainId[ChainId["ETH"] = 1] = "ETH";
    ChainId[ChainId["OPTIMISM"] = 10] = "OPTIMISM";
    ChainId[ChainId["BSC"] = 56] = "BSC";
    ChainId[ChainId["POLYGON"] = 137] = "POLYGON";
    ChainId[ChainId["ZKSYNC"] = 324] = "ZKSYNC";
    ChainId[ChainId["BASE"] = 8453] = "BASE";
    ChainId[ChainId["ARBITRUM"] = 42161] = "ARBITRUM";
    ChainId[ChainId["AVALANCHE"] = 43114] = "AVALANCHE";
    ChainId[ChainId["LINEA"] = 59144] = "LINEA";
    ChainId[ChainId["SOLANA"] = 1151111081099710] = "SOLANA";
    ChainId[ChainId["BTC"] = 20000000000001] = "BTC";
})(ChainId || (exports.ChainId = ChainId = {}));
var RequestStatus;
(function (RequestStatus) {
    RequestStatus[RequestStatus["LOADING"] = 0] = "LOADING";
    RequestStatus[RequestStatus["FETCHED"] = 1] = "FETCHED";
    RequestStatus[RequestStatus["ERROR"] = 2] = "ERROR";
})(RequestStatus || (exports.RequestStatus = RequestStatus = {}));
var BridgeUserAction;
(function (BridgeUserAction) {
    BridgeUserAction["SELECT_DEST_NETWORK"] = "selectDestNetwork";
    BridgeUserAction["UPDATE_QUOTE_PARAMS"] = "updateBridgeQuoteRequestParams";
})(BridgeUserAction || (exports.BridgeUserAction = BridgeUserAction = {}));
var BridgeBackgroundAction;
(function (BridgeBackgroundAction) {
    BridgeBackgroundAction["SET_CHAIN_INTERVAL_LENGTH"] = "setChainIntervalLength";
    BridgeBackgroundAction["RESET_STATE"] = "resetState";
    BridgeBackgroundAction["GET_BRIDGE_ERC20_ALLOWANCE"] = "getBridgeERC20Allowance";
    BridgeBackgroundAction["TRACK_METAMETRICS_EVENT"] = "trackUnifiedSwapBridgeEvent";
    BridgeBackgroundAction["STOP_POLLING_FOR_QUOTES"] = "stopPollingForQuotes";
    BridgeBackgroundAction["FETCH_QUOTES"] = "fetchQuotes";
})(BridgeBackgroundAction || (exports.BridgeBackgroundAction = BridgeBackgroundAction = {}));
//# sourceMappingURL=types.cjs.map