"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getFeeForTransactionRequest = exports.getMinimumBalanceForRentExemptionRequest = void 0;
const keyring_api_1 = require("@metamask/keyring-api");
const uuid_1 = require("uuid");
const getMinimumBalanceForRentExemptionRequest = (snapId) => {
    return {
        snapId: snapId,
        origin: 'metamask',
        handler: 'onProtocolRequest',
        request: {
            method: ' ',
            jsonrpc: '2.0',
            params: {
                scope: keyring_api_1.SolScope.Mainnet,
                request: {
                    id: (0, uuid_1.v4)(),
                    jsonrpc: '2.0',
                    method: 'getMinimumBalanceForRentExemption',
                    params: [0, { commitment: 'confirmed' }],
                },
            },
        },
    };
};
exports.getMinimumBalanceForRentExemptionRequest = getMinimumBalanceForRentExemptionRequest;
const getFeeForTransactionRequest = (snapId, transaction) => {
    return {
        snapId: snapId,
        origin: 'metamask',
        handler: 'onRpcRequest',
        request: {
            method: 'getFeeForTransaction',
            params: {
                transaction,
                scope: keyring_api_1.SolScope.Mainnet,
            },
        },
    };
};
exports.getFeeForTransactionRequest = getFeeForTransactionRequest;
//# sourceMappingURL=snaps.cjs.map