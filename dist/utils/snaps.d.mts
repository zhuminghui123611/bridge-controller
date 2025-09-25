import { SolScope } from "@metamask/keyring-api";
export declare const getMinimumBalanceForRentExemptionRequest: (snapId: string) => {
    snapId: never;
    origin: string;
    handler: never;
    request: {
        method: string;
        jsonrpc: string;
        params: {
            scope: SolScope;
            request: {
                id: string;
                jsonrpc: string;
                method: string;
                params: (number | {
                    commitment: string;
                })[];
            };
        };
    };
};
export declare const getFeeForTransactionRequest: (snapId: string, transaction: string) => {
    snapId: never;
    origin: string;
    handler: never;
    request: {
        method: string;
        params: {
            transaction: string;
            scope: SolScope;
        };
    };
};
//# sourceMappingURL=snaps.d.mts.map