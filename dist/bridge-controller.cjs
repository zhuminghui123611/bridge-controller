"use strict";
var __classPrivateFieldSet = (this && this.__classPrivateFieldSet) || function (receiver, state, value, kind, f) {
    if (kind === "m") throw new TypeError("Private method is not writable");
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return (kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value)), value;
};
var __classPrivateFieldGet = (this && this.__classPrivateFieldGet) || function (receiver, state, kind, f) {
    if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var _BridgeController_instances, _BridgeController_abortController, _BridgeController_quotesFirstFetched, _BridgeController_clientId, _BridgeController_getLayer1GasFee, _BridgeController_fetchFn, _BridgeController_trackMetaMetricsFn, _BridgeController_trace, _BridgeController_config, _BridgeController_trackResponseValidationFailures, _BridgeController_getExchangeRateSources, _BridgeController_fetchAssetExchangeRates, _BridgeController_hasSufficientBalance, _BridgeController_fetchBridgeQuotes, _BridgeController_appendL1GasFees, _BridgeController_setMinimumBalanceForRentExemptionInLamports, _BridgeController_appendSolanaFees, _BridgeController_getMultichainSelectedAccount, _BridgeController_getSelectedNetworkClientId, _BridgeController_getSelectedNetworkClient, _BridgeController_getRequestParams, _BridgeController_getRequestMetadata, _BridgeController_getQuoteFetchData, _BridgeController_getEventProperties, _BridgeController_trackInputChangedEvents;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BridgeController = void 0;
const contracts_1 = require("@ethersproject/contracts");
const providers_1 = require("@ethersproject/providers");
const metamask_eth_abis_1 = require("@metamask/metamask-eth-abis");
const polling_controller_1 = require("@metamask/polling-controller");
const utils_1 = require("@metamask/utils");
const bridge_1 = require("./constants/bridge.cjs");
const chains_1 = require("./constants/chains.cjs");
const traces_1 = require("./constants/traces.cjs");
const selectors_1 = require("./selectors.cjs");
const types_1 = require("./types.cjs");
const assets_1 = require("./utils/assets.cjs");
const balance_1 = require("./utils/balance.cjs");
const bridge_2 = require("./utils/bridge.cjs");
const caip_formatters_1 = require("./utils/caip-formatters.cjs");
const feature_flags_1 = require("./utils/feature-flags.cjs");
const fetch_1 = require("./utils/fetch.cjs");
const constants_1 = require("./utils/metrics/constants.cjs");
const properties_1 = require("./utils/metrics/properties.cjs");
const quote_1 = require("./utils/quote.cjs");
const snaps_1 = require("./utils/snaps.cjs");
const validators_1 = require("./utils/validators.cjs");
const metadata = {
    quoteRequest: {
        includeInStateLogs: true,
        persist: false,
        anonymous: false,
        usedInUi: true,
    },
    quotes: {
        includeInStateLogs: true,
        persist: false,
        anonymous: false,
        usedInUi: true,
    },
    quotesInitialLoadTime: {
        includeInStateLogs: true,
        persist: false,
        anonymous: false,
        usedInUi: true,
    },
    quotesLastFetched: {
        includeInStateLogs: true,
        persist: false,
        anonymous: false,
        usedInUi: true,
    },
    quotesLoadingStatus: {
        includeInStateLogs: true,
        persist: false,
        anonymous: false,
        usedInUi: true,
    },
    quoteFetchError: {
        includeInStateLogs: true,
        persist: false,
        anonymous: false,
        usedInUi: true,
    },
    quotesRefreshCount: {
        includeInStateLogs: true,
        persist: false,
        anonymous: false,
        usedInUi: true,
    },
    assetExchangeRates: {
        includeInStateLogs: true,
        persist: false,
        anonymous: false,
        usedInUi: true,
    },
    minimumBalanceForRentExemptionInLamports: {
        includeInStateLogs: true,
        persist: false,
        anonymous: false,
        usedInUi: true,
    },
};
class BridgeController extends (0, polling_controller_1.StaticIntervalPollingController)() {
    constructor({ messenger, state, clientId, getLayer1GasFee, fetchFn, config, trackMetaMetricsFn, traceFn, }) {
        super({
            name: bridge_1.BRIDGE_CONTROLLER_NAME,
            metadata,
            messenger,
            state: {
                ...(0, bridge_2.getDefaultBridgeControllerState)(),
                ...state,
            },
        });
        _BridgeController_instances.add(this);
        _BridgeController_abortController.set(this, void 0);
        _BridgeController_quotesFirstFetched.set(this, void 0);
        _BridgeController_clientId.set(this, void 0);
        _BridgeController_getLayer1GasFee.set(this, void 0);
        _BridgeController_fetchFn.set(this, void 0);
        _BridgeController_trackMetaMetricsFn.set(this, void 0);
        _BridgeController_trace.set(this, void 0);
        _BridgeController_config.set(this, void 0);
        this._executePoll = async (pollingInput) => {
            await __classPrivateFieldGet(this, _BridgeController_fetchBridgeQuotes, "f").call(this, pollingInput);
        };
        this.updateBridgeQuoteRequestParams = async (paramsToUpdate, context) => {
            this.stopAllPolling();
            __classPrivateFieldGet(this, _BridgeController_abortController, "f")?.abort(constants_1.AbortReason.QuoteRequestUpdated);
            __classPrivateFieldGet(this, _BridgeController_trackInputChangedEvents, "f").call(this, paramsToUpdate);
            const updatedQuoteRequest = {
                ...bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quoteRequest,
                ...paramsToUpdate,
            };
            this.update((state) => {
                state.quoteRequest = updatedQuoteRequest;
                state.quotes = bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotes;
                state.quotesLastFetched =
                    bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotesLastFetched;
                state.quotesLoadingStatus =
                    bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotesLoadingStatus;
                state.quoteFetchError = bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quoteFetchError;
                state.quotesRefreshCount =
                    bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotesRefreshCount;
                state.quotesInitialLoadTime =
                    bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotesInitialLoadTime;
                // Reset required minimum balance if the source chain is not Solana
                if (updatedQuoteRequest.srcChainId &&
                    !(0, bridge_2.isSolanaChainId)(updatedQuoteRequest.srcChainId)) {
                    state.minimumBalanceForRentExemptionInLamports =
                        bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.minimumBalanceForRentExemptionInLamports;
                }
            });
            await __classPrivateFieldGet(this, _BridgeController_fetchAssetExchangeRates, "f").call(this, updatedQuoteRequest).catch((error) => console.warn('Failed to fetch asset exchange rates', error));
            if ((0, quote_1.isValidQuoteRequest)(updatedQuoteRequest)) {
                __classPrivateFieldSet(this, _BridgeController_quotesFirstFetched, Date.now(), "f");
                const providerConfig = __classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getSelectedNetworkClient).call(this)?.configuration;
                let insufficientBal;
                if ((0, bridge_2.isSolanaChainId)(updatedQuoteRequest.srcChainId)) {
                    // If the source chain is not an EVM network, use value from params
                    insufficientBal = paramsToUpdate.insufficientBal;
                }
                else if (providerConfig?.rpcUrl?.includes('tenderly')) {
                    // If the rpcUrl is a tenderly fork (e2e tests), set insufficientBal=true
                    // The bridge-api filters out quotes if the balance on mainnet is insufficient so this override allows quotes to always be returned
                    insufficientBal = true;
                }
                else {
                    // Otherwise query the src token balance from the RPC provider
                    insufficientBal =
                        paramsToUpdate.insufficientBal ??
                            !(await __classPrivateFieldGet(this, _BridgeController_hasSufficientBalance, "f").call(this, updatedQuoteRequest));
                }
                const networkClientId = __classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getSelectedNetworkClientId).call(this);
                // Set refresh rate based on the source chain before starting polling
                this.setChainIntervalLength();
                this.startPolling({
                    networkClientId,
                    updatedQuoteRequest: {
                        ...updatedQuoteRequest,
                        insufficientBal,
                    },
                    context,
                });
            }
        };
        /**
         * Fetches quotes for specified request without updating the controller state
         * This method does not start polling for quotes and does not emit UnifiedSwapBridge events
         *
         * @param quoteRequest - The parameters for quote requests to fetch
         * @param abortSignal - The abort signal to cancel all the requests
         * @param featureId - The feature ID that maps to quoteParam overrides from LD
         * @returns A list of validated quotes
         */
        this.fetchQuotes = async (quoteRequest, abortSignal = null, featureId = null) => {
            const bridgeFeatureFlags = (0, feature_flags_1.getBridgeFeatureFlags)(this.messagingSystem);
            // If featureId is specified, retrieve the quoteRequestOverrides for that featureId
            const quoteRequestOverrides = featureId
                ? bridgeFeatureFlags.quoteRequestOverrides?.[featureId]
                : undefined;
            // If quoteRequestOverrides is specified, merge it with the quoteRequest
            const { quotes: baseQuotes, validationFailures } = await (0, fetch_1.fetchBridgeQuotes)(quoteRequestOverrides
                ? { ...quoteRequest, ...quoteRequestOverrides }
                : quoteRequest, abortSignal, __classPrivateFieldGet(this, _BridgeController_clientId, "f"), __classPrivateFieldGet(this, _BridgeController_fetchFn, "f"), __classPrivateFieldGet(this, _BridgeController_config, "f").customBridgeApiBaseUrl ?? bridge_1.BRIDGE_PROD_API_BASE_URL);
            __classPrivateFieldGet(this, _BridgeController_trackResponseValidationFailures, "f").call(this, validationFailures);
            const quotesWithL1GasFees = await __classPrivateFieldGet(this, _BridgeController_appendL1GasFees, "f").call(this, baseQuotes);
            const quotesWithSolanaFees = await __classPrivateFieldGet(this, _BridgeController_appendSolanaFees, "f").call(this, baseQuotes);
            const quotesWithFees = quotesWithL1GasFees ?? quotesWithSolanaFees ?? baseQuotes;
            // Sort perps quotes by increasing estimated processing time (fastest first)
            if (featureId === validators_1.FeatureId.PERPS) {
                return quotesWithFees.sort((a, b) => {
                    return (a.estimatedProcessingTimeInSeconds -
                        b.estimatedProcessingTimeInSeconds);
                });
            }
            return quotesWithFees;
        };
        _BridgeController_trackResponseValidationFailures.set(this, (validationFailures) => {
            if (validationFailures.length === 0) {
                return;
            }
            this.trackUnifiedSwapBridgeEvent(constants_1.UnifiedSwapBridgeEventName.QuotesValidationFailed, {
                failures: validationFailures,
            });
        });
        _BridgeController_getExchangeRateSources.set(this, () => {
            return {
                ...this.messagingSystem.call('MultichainAssetsRatesController:getState'),
                ...this.messagingSystem.call('CurrencyRateController:getState'),
                ...this.messagingSystem.call('TokenRatesController:getState'),
                ...this.state,
            };
        });
        /**
         * Fetches the exchange rates for the assets in the quote request if they are not already in the state
         * In addition to the selected tokens, this also fetches the native asset for the source and destination chains
         *
         * @param quoteRequest - The quote request
         * @param quoteRequest.srcChainId - The source chain ID
         * @param quoteRequest.srcTokenAddress - The source token address
         * @param quoteRequest.destChainId - The destination chain ID
         * @param quoteRequest.destTokenAddress - The destination token address
         */
        _BridgeController_fetchAssetExchangeRates.set(this, async ({ srcChainId, srcTokenAddress, destChainId, destTokenAddress, }) => {
            const assetIds = new Set([]);
            const exchangeRateSources = __classPrivateFieldGet(this, _BridgeController_getExchangeRateSources, "f").call(this);
            if (srcTokenAddress &&
                srcChainId &&
                !(0, selectors_1.selectIsAssetExchangeRateInState)(exchangeRateSources, srcChainId, srcTokenAddress)) {
                (0, assets_1.getAssetIdsForToken)(srcTokenAddress, srcChainId).forEach((assetId) => assetIds.add(assetId));
            }
            if (destTokenAddress &&
                destChainId &&
                !(0, selectors_1.selectIsAssetExchangeRateInState)(exchangeRateSources, destChainId, destTokenAddress)) {
                (0, assets_1.getAssetIdsForToken)(destTokenAddress, destChainId).forEach((assetId) => assetIds.add(assetId));
            }
            const currency = this.messagingSystem.call('CurrencyRateController:getState').currentCurrency;
            if (assetIds.size === 0) {
                return;
            }
            const pricesByAssetId = await (0, fetch_1.fetchAssetPrices)({
                assetIds,
                currencies: new Set([currency]),
                clientId: __classPrivateFieldGet(this, _BridgeController_clientId, "f"),
                fetchFn: __classPrivateFieldGet(this, _BridgeController_fetchFn, "f"),
            });
            const exchangeRates = (0, assets_1.toExchangeRates)(currency, pricesByAssetId);
            this.update((state) => {
                state.assetExchangeRates = {
                    ...state.assetExchangeRates,
                    ...exchangeRates,
                };
            });
        });
        _BridgeController_hasSufficientBalance.set(this, async (quoteRequest) => {
            const walletAddress = __classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getMultichainSelectedAccount).call(this)?.address;
            const srcChainIdInHex = (0, caip_formatters_1.formatChainIdToHex)(quoteRequest.srcChainId);
            const provider = __classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getSelectedNetworkClient).call(this)?.provider;
            const normalizedSrcTokenAddress = (0, caip_formatters_1.formatAddressToCaipReference)(quoteRequest.srcTokenAddress);
            return (provider &&
                walletAddress &&
                normalizedSrcTokenAddress &&
                quoteRequest.srcTokenAmount &&
                srcChainIdInHex &&
                (await (0, balance_1.hasSufficientBalance)(provider, walletAddress, normalizedSrcTokenAddress, quoteRequest.srcTokenAmount, srcChainIdInHex)));
        });
        this.stopPollingForQuotes = (reason) => {
            this.stopAllPolling();
            __classPrivateFieldGet(this, _BridgeController_abortController, "f")?.abort(reason);
        };
        this.resetState = () => {
            this.stopPollingForQuotes(constants_1.AbortReason.ResetState);
            this.update((state) => {
                // Cannot do direct assignment to state, i.e. state = {... }, need to manually assign each field
                state.quoteRequest = bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quoteRequest;
                state.quotesInitialLoadTime =
                    bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotesInitialLoadTime;
                state.quotes = bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotes;
                state.quotesLastFetched =
                    bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotesLastFetched;
                state.quotesLoadingStatus =
                    bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotesLoadingStatus;
                state.quoteFetchError = bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quoteFetchError;
                state.quotesRefreshCount =
                    bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotesRefreshCount;
                state.assetExchangeRates =
                    bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.assetExchangeRates;
                state.minimumBalanceForRentExemptionInLamports =
                    bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.minimumBalanceForRentExemptionInLamports;
            });
        };
        /**
         * Sets the interval length based on the source chain
         */
        this.setChainIntervalLength = () => {
            const { state } = this;
            const { srcChainId } = state.quoteRequest;
            const bridgeFeatureFlags = (0, feature_flags_1.getBridgeFeatureFlags)(this.messagingSystem);
            const refreshRateOverride = srcChainId
                ? bridgeFeatureFlags.chains[(0, caip_formatters_1.formatChainIdToCaip)(srcChainId)]?.refreshRate
                : undefined;
            const defaultRefreshRate = bridgeFeatureFlags.refreshRate;
            this.setIntervalLength(refreshRateOverride ?? defaultRefreshRate);
        };
        _BridgeController_fetchBridgeQuotes.set(this, async ({ networkClientId: _networkClientId, updatedQuoteRequest, context, }) => {
            __classPrivateFieldGet(this, _BridgeController_abortController, "f")?.abort('New quote request');
            __classPrivateFieldSet(this, _BridgeController_abortController, new AbortController(), "f");
            this.trackUnifiedSwapBridgeEvent(constants_1.UnifiedSwapBridgeEventName.QuotesRequested, context);
            this.update((state) => {
                state.quotesLoadingStatus = types_1.RequestStatus.LOADING;
                state.quoteRequest = updatedQuoteRequest;
                state.quoteFetchError = bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quoteFetchError;
            });
            try {
                await __classPrivateFieldGet(this, _BridgeController_trace, "f").call(this, {
                    name: (0, bridge_2.isCrossChain)(updatedQuoteRequest.srcChainId, updatedQuoteRequest.destChainId)
                        ? traces_1.TraceName.BridgeQuotesFetched
                        : traces_1.TraceName.SwapQuotesFetched,
                    data: {
                        srcChainId: (0, caip_formatters_1.formatChainIdToCaip)(updatedQuoteRequest.srcChainId),
                        destChainId: (0, caip_formatters_1.formatChainIdToCaip)(updatedQuoteRequest.destChainId),
                    },
                }, async () => {
                    // This call is not awaited to prevent blocking quote fetching if the snap takes too long to respond
                    // eslint-disable-next-line @typescript-eslint/no-floating-promises
                    __classPrivateFieldGet(this, _BridgeController_setMinimumBalanceForRentExemptionInLamports, "f").call(this, updatedQuoteRequest.srcChainId);
                    const quotes = await this.fetchQuotes(updatedQuoteRequest, 
                    // AbortController is always defined by this line, because we assign it a few lines above,
                    // not sure why Jest thinks it's not
                    // Linters accurately say that it's defined
                    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
                    __classPrivateFieldGet(this, _BridgeController_abortController, "f").signal);
                    this.update((state) => {
                        state.quotes = quotes;
                        state.quotesLoadingStatus = types_1.RequestStatus.FETCHED;
                    });
                });
            }
            catch (error) {
                const isAbortError = error.name === 'AbortError';
                if (isAbortError ||
                    [
                        constants_1.AbortReason.ResetState,
                        constants_1.AbortReason.NewQuoteRequest,
                        constants_1.AbortReason.QuoteRequestUpdated,
                    ].includes(error)) {
                    // Exit the function early to prevent other state updates
                    return;
                }
                this.update((state) => {
                    state.quoteFetchError =
                        error instanceof Error ? error.message : (error?.toString() ?? null);
                    state.quotesLoadingStatus = types_1.RequestStatus.ERROR;
                    state.quotes = bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.quotes;
                });
                this.trackUnifiedSwapBridgeEvent(constants_1.UnifiedSwapBridgeEventName.QuotesError, context);
                console.log('Failed to fetch bridge quotes', error);
            }
            const bridgeFeatureFlags = (0, feature_flags_1.getBridgeFeatureFlags)(this.messagingSystem);
            const { maxRefreshCount } = bridgeFeatureFlags;
            // Stop polling if the maximum number of refreshes has been reached
            if (updatedQuoteRequest.insufficientBal ||
                (!updatedQuoteRequest.insufficientBal &&
                    this.state.quotesRefreshCount >= maxRefreshCount)) {
                this.stopAllPolling();
            }
            // Update quote fetching stats
            const quotesLastFetched = Date.now();
            this.update((state) => {
                state.quotesInitialLoadTime =
                    state.quotesRefreshCount === 0 && __classPrivateFieldGet(this, _BridgeController_quotesFirstFetched, "f")
                        ? quotesLastFetched - __classPrivateFieldGet(this, _BridgeController_quotesFirstFetched, "f")
                        : this.state.quotesInitialLoadTime;
                state.quotesLastFetched = quotesLastFetched;
                state.quotesRefreshCount += 1;
            });
        });
        _BridgeController_appendL1GasFees.set(this, async (quotes) => {
            // Indicates whether some of the quotes are not for optimism or base
            const hasInvalidQuotes = quotes.some(({ quote }) => {
                const chainId = (0, caip_formatters_1.formatChainIdToCaip)(quote.srcChainId);
                return ![chains_1.CHAIN_IDS.OPTIMISM, chains_1.CHAIN_IDS.BASE]
                    .map(caip_formatters_1.formatChainIdToCaip)
                    .includes(chainId);
            });
            // Only append L1 gas fees if all quotes are for either optimism or base
            if (hasInvalidQuotes) {
                return undefined;
            }
            const l1GasFeePromises = Promise.allSettled(quotes.map(async (quoteResponse) => {
                const { quote, trade, approval } = quoteResponse;
                const chainId = (0, utils_1.numberToHex)(quote.srcChainId);
                const getTxParams = (txData) => ({
                    from: txData.from,
                    to: txData.to,
                    value: txData.value,
                    data: txData.data,
                    gasLimit: txData.gasLimit?.toString(),
                });
                const approvalL1GasFees = approval
                    ? await __classPrivateFieldGet(this, _BridgeController_getLayer1GasFee, "f").call(this, {
                        transactionParams: getTxParams(approval),
                        chainId,
                    })
                    : '0x0';
                const tradeL1GasFees = await __classPrivateFieldGet(this, _BridgeController_getLayer1GasFee, "f").call(this, {
                    transactionParams: getTxParams(trade),
                    chainId,
                });
                if (approvalL1GasFees === undefined || tradeL1GasFees === undefined) {
                    return undefined;
                }
                return {
                    ...quoteResponse,
                    l1GasFeesInHexWei: (0, bridge_2.sumHexes)(approvalL1GasFees, tradeL1GasFees),
                };
            }));
            const quotesWithL1GasFees = (await l1GasFeePromises).reduce((acc, result) => {
                if (result.status === 'fulfilled' && result.value) {
                    acc.push(result.value);
                }
                else if (result.status === 'rejected') {
                    console.error('Error calculating L1 gas fees for quote', result.reason);
                }
                return acc;
            }, []);
            return quotesWithL1GasFees;
        });
        _BridgeController_setMinimumBalanceForRentExemptionInLamports.set(this, (srcChainId) => {
            const selectedAccount = __classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getMultichainSelectedAccount).call(this);
            return (0, bridge_2.isSolanaChainId)(srcChainId) && selectedAccount?.metadata?.snap?.id
                ? this.messagingSystem
                    .call('SnapController:handleRequest', (0, snaps_1.getMinimumBalanceForRentExemptionRequest)(selectedAccount.metadata.snap?.id)) // eslint-disable-next-line promise/always-return
                    .then((result) => {
                    this.update((state) => {
                        state.minimumBalanceForRentExemptionInLamports = String(result);
                    });
                })
                    .catch((error) => {
                    console.error('Error setting minimum balance for rent exemption', error);
                    this.update((state) => {
                        state.minimumBalanceForRentExemptionInLamports =
                            bridge_1.DEFAULT_BRIDGE_CONTROLLER_STATE.minimumBalanceForRentExemptionInLamports;
                    });
                })
                : undefined;
        });
        _BridgeController_appendSolanaFees.set(this, async (quotes) => {
            // Return early if some of the quotes are not for solana
            if (quotes.some(({ quote: { srcChainId } }) => !(0, bridge_2.isSolanaChainId)(srcChainId))) {
                return undefined;
            }
            const solanaFeePromises = Promise.allSettled(quotes.map(async (quoteResponse) => {
                const { trade } = quoteResponse;
                const selectedAccount = __classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getMultichainSelectedAccount).call(this);
                if (selectedAccount?.metadata?.snap?.id && typeof trade === 'string') {
                    const { value: fees } = (await this.messagingSystem.call('SnapController:handleRequest', (0, snaps_1.getFeeForTransactionRequest)(selectedAccount.metadata.snap?.id, trade)));
                    return {
                        ...quoteResponse,
                        solanaFeesInLamports: fees,
                    };
                }
                return quoteResponse;
            }));
            const quotesWithSolanaFees = (await solanaFeePromises).reduce((acc, result) => {
                if (result.status === 'fulfilled' && result.value) {
                    acc.push(result.value);
                }
                else if (result.status === 'rejected') {
                    console.error('Error calculating solana fees for quote', result.reason);
                }
                return acc;
            }, []);
            return quotesWithSolanaFees;
        });
        _BridgeController_getRequestParams.set(this, () => {
            const srcChainIdCaip = (0, caip_formatters_1.formatChainIdToCaip)(this.state.quoteRequest.srcChainId ||
                __classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getSelectedNetworkClient).call(this).configuration.chainId);
            return (0, properties_1.getRequestParams)(this.state.quoteRequest, srcChainIdCaip);
        });
        _BridgeController_getRequestMetadata.set(this, () => {
            return {
                slippage_limit: this.state.quoteRequest.slippage,
                swap_type: (0, properties_1.getSwapTypeFromQuote)(this.state.quoteRequest),
                is_hardware_wallet: (0, properties_1.isHardwareWallet)(__classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getMultichainSelectedAccount).call(this)),
                custom_slippage: (0, properties_1.isCustomSlippage)(this.state.quoteRequest.slippage),
            };
        });
        _BridgeController_getQuoteFetchData.set(this, () => {
            return {
                quotes_count: this.state.quotes.length,
                quotes_list: this.state.quotes.map(({ quote }) => (0, properties_1.formatProviderLabel)(quote)),
                initial_load_time_all_quotes: this.state.quotesInitialLoadTime ?? 0,
            };
        });
        _BridgeController_getEventProperties.set(this, (eventName, propertiesFromClient) => {
            const baseProperties = {
                ...propertiesFromClient,
                action_type: constants_1.MetricsActionType.SWAPBRIDGE_V1,
            };
            switch (eventName) {
                case constants_1.UnifiedSwapBridgeEventName.ButtonClicked:
                case constants_1.UnifiedSwapBridgeEventName.PageViewed:
                    return {
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestParams, "f").call(this),
                        ...baseProperties,
                    };
                case constants_1.UnifiedSwapBridgeEventName.QuotesValidationFailed:
                    return {
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestParams, "f").call(this),
                        refresh_count: this.state.quotesRefreshCount,
                        ...baseProperties,
                    };
                case constants_1.UnifiedSwapBridgeEventName.QuotesReceived:
                    return {
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestParams, "f").call(this),
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestMetadata, "f").call(this),
                        ...__classPrivateFieldGet(this, _BridgeController_getQuoteFetchData, "f").call(this),
                        refresh_count: this.state.quotesRefreshCount,
                        ...baseProperties,
                    };
                case constants_1.UnifiedSwapBridgeEventName.QuotesRequested:
                    return {
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestParams, "f").call(this),
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestMetadata, "f").call(this),
                        has_sufficient_funds: !this.state.quoteRequest.insufficientBal,
                        ...baseProperties,
                    };
                case constants_1.UnifiedSwapBridgeEventName.QuotesError:
                    return {
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestParams, "f").call(this),
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestMetadata, "f").call(this),
                        error_message: this.state.quoteFetchError,
                        has_sufficient_funds: !this.state.quoteRequest.insufficientBal,
                        ...baseProperties,
                    };
                case constants_1.UnifiedSwapBridgeEventName.AllQuotesOpened:
                case constants_1.UnifiedSwapBridgeEventName.AllQuotesSorted:
                case constants_1.UnifiedSwapBridgeEventName.QuoteSelected:
                    return {
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestParams, "f").call(this),
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestMetadata, "f").call(this),
                        ...__classPrivateFieldGet(this, _BridgeController_getQuoteFetchData, "f").call(this),
                        ...baseProperties,
                    };
                case constants_1.UnifiedSwapBridgeEventName.SnapConfirmationViewed:
                    return {
                        ...baseProperties,
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestParams, "f").call(this),
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestMetadata, "f").call(this),
                    };
                case constants_1.UnifiedSwapBridgeEventName.Failed: {
                    // Populate the properties that the error occurred before the tx was submitted
                    return {
                        ...baseProperties,
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestParams, "f").call(this),
                        ...__classPrivateFieldGet(this, _BridgeController_getRequestMetadata, "f").call(this),
                        ...__classPrivateFieldGet(this, _BridgeController_getQuoteFetchData, "f").call(this),
                        ...propertiesFromClient,
                    };
                }
                case constants_1.UnifiedSwapBridgeEventName.AssetDetailTooltipClicked:
                    return baseProperties;
                // These events may be published after the bridge-controller state is reset
                // So the BridgeStatusController populates all the properties
                case constants_1.UnifiedSwapBridgeEventName.Submitted:
                case constants_1.UnifiedSwapBridgeEventName.Completed:
                    return propertiesFromClient;
                case constants_1.UnifiedSwapBridgeEventName.InputChanged:
                default:
                    return baseProperties;
            }
        });
        _BridgeController_trackInputChangedEvents.set(this, (paramsToUpdate) => {
            Object.entries(paramsToUpdate).forEach(([key, value]) => {
                const inputKey = properties_1.toInputChangedPropertyKey[key];
                const inputValue = properties_1.toInputChangedPropertyValue[key]?.(paramsToUpdate);
                if (inputKey &&
                    inputValue !== undefined &&
                    value !== this.state.quoteRequest[key]) {
                    this.trackUnifiedSwapBridgeEvent(constants_1.UnifiedSwapBridgeEventName.InputChanged, {
                        input: inputKey,
                        input_value: inputValue,
                    });
                }
            });
        });
        /**
         * This method tracks cross-chain swaps events
         *
         * @param eventName - The name of the event to track
         * @param propertiesFromClient - Properties that can't be calculated from the event name and need to be provided by the client
         * @example
         * this.trackUnifiedSwapBridgeEvent(UnifiedSwapBridgeEventName.ActionOpened, {
         *   location: MetaMetricsSwapsEventSource.MainView,
         * });
         */
        this.trackUnifiedSwapBridgeEvent = (eventName, propertiesFromClient) => {
            try {
                const combinedPropertiesForEvent = __classPrivateFieldGet(this, _BridgeController_getEventProperties, "f").call(this, eventName, propertiesFromClient);
                __classPrivateFieldGet(this, _BridgeController_trackMetaMetricsFn, "f").call(this, eventName, combinedPropertiesForEvent);
            }
            catch (error) {
                console.error('Error tracking cross-chain swaps MetaMetrics event', error);
            }
        };
        /**
         *
         * @param contractAddress - The address of the ERC20 token contract
         * @param chainId - The hex chain ID of the bridge network
         * @returns The atomic allowance of the ERC20 token contract
         */
        this.getBridgeERC20Allowance = async (contractAddress, chainId) => {
            const provider = __classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getSelectedNetworkClient).call(this)?.provider;
            if (!provider) {
                throw new Error('No provider found');
            }
            const ethersProvider = new providers_1.Web3Provider(provider);
            const contract = new contracts_1.Contract(contractAddress, metamask_eth_abis_1.abiERC20, ethersProvider);
            const { address: walletAddress } = __classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getMultichainSelectedAccount).call(this) ?? {};
            const allowance = await contract.allowance(walletAddress, bridge_1.METABRIDGE_CHAIN_TO_ADDRESS_MAP[chainId]);
            return allowance.toString();
        };
        this.setIntervalLength(bridge_1.REFRESH_INTERVAL_MS);
        __classPrivateFieldSet(this, _BridgeController_abortController, new AbortController(), "f");
        __classPrivateFieldSet(this, _BridgeController_getLayer1GasFee, getLayer1GasFee, "f");
        __classPrivateFieldSet(this, _BridgeController_clientId, clientId, "f");
        __classPrivateFieldSet(this, _BridgeController_fetchFn, fetchFn, "f");
        __classPrivateFieldSet(this, _BridgeController_trackMetaMetricsFn, trackMetaMetricsFn, "f");
        __classPrivateFieldSet(this, _BridgeController_config, config ?? {}, "f");
        __classPrivateFieldSet(this, _BridgeController_trace, traceFn ?? ((_request, fn) => fn?.()), "f");
        // Register action handlers
        this.messagingSystem.registerActionHandler(`${bridge_1.BRIDGE_CONTROLLER_NAME}:setChainIntervalLength`, this.setChainIntervalLength.bind(this));
        this.messagingSystem.registerActionHandler(`${bridge_1.BRIDGE_CONTROLLER_NAME}:updateBridgeQuoteRequestParams`, this.updateBridgeQuoteRequestParams.bind(this));
        this.messagingSystem.registerActionHandler(`${bridge_1.BRIDGE_CONTROLLER_NAME}:resetState`, this.resetState.bind(this));
        this.messagingSystem.registerActionHandler(`${bridge_1.BRIDGE_CONTROLLER_NAME}:getBridgeERC20Allowance`, this.getBridgeERC20Allowance.bind(this));
        this.messagingSystem.registerActionHandler(`${bridge_1.BRIDGE_CONTROLLER_NAME}:trackUnifiedSwapBridgeEvent`, this.trackUnifiedSwapBridgeEvent.bind(this));
        this.messagingSystem.registerActionHandler(`${bridge_1.BRIDGE_CONTROLLER_NAME}:stopPollingForQuotes`, this.stopPollingForQuotes.bind(this));
        this.messagingSystem.registerActionHandler(`${bridge_1.BRIDGE_CONTROLLER_NAME}:fetchQuotes`, this.fetchQuotes.bind(this));
    }
}
exports.BridgeController = BridgeController;
_BridgeController_abortController = new WeakMap(), _BridgeController_quotesFirstFetched = new WeakMap(), _BridgeController_clientId = new WeakMap(), _BridgeController_getLayer1GasFee = new WeakMap(), _BridgeController_fetchFn = new WeakMap(), _BridgeController_trackMetaMetricsFn = new WeakMap(), _BridgeController_trace = new WeakMap(), _BridgeController_config = new WeakMap(), _BridgeController_trackResponseValidationFailures = new WeakMap(), _BridgeController_getExchangeRateSources = new WeakMap(), _BridgeController_fetchAssetExchangeRates = new WeakMap(), _BridgeController_hasSufficientBalance = new WeakMap(), _BridgeController_fetchBridgeQuotes = new WeakMap(), _BridgeController_appendL1GasFees = new WeakMap(), _BridgeController_setMinimumBalanceForRentExemptionInLamports = new WeakMap(), _BridgeController_appendSolanaFees = new WeakMap(), _BridgeController_getRequestParams = new WeakMap(), _BridgeController_getRequestMetadata = new WeakMap(), _BridgeController_getQuoteFetchData = new WeakMap(), _BridgeController_getEventProperties = new WeakMap(), _BridgeController_trackInputChangedEvents = new WeakMap(), _BridgeController_instances = new WeakSet(), _BridgeController_getMultichainSelectedAccount = function _BridgeController_getMultichainSelectedAccount() {
    return this.messagingSystem.call('AccountsController:getSelectedMultichainAccount');
}, _BridgeController_getSelectedNetworkClientId = function _BridgeController_getSelectedNetworkClientId() {
    const { selectedNetworkClientId } = this.messagingSystem.call('NetworkController:getState');
    // console.log('===selectedNetworkClientId', selectedNetworkClientId);
    return selectedNetworkClientId;
}, _BridgeController_getSelectedNetworkClient = function _BridgeController_getSelectedNetworkClient() {
    const selectedNetworkClientId = __classPrivateFieldGet(this, _BridgeController_instances, "m", _BridgeController_getSelectedNetworkClientId).call(this);
    const networkClient = this.messagingSystem.call('NetworkController:getNetworkClientById', selectedNetworkClientId);
    return networkClient;
};
//# sourceMappingURL=bridge-controller.cjs.map