"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SYMBOL_TO_SLIP44_MAP = exports.SWAPS_CHAINID_DEFAULT_TOKEN_MAP = void 0;
const keyring_api_1 = require("@metamask/keyring-api");
const chains_1 = require("./chains.cjs");
const DEFAULT_TOKEN_ADDRESS = '0x0000000000000000000000000000000000000000';
const CURRENCY_SYMBOLS = {
    ARBITRUM: 'ETH',
    AVALANCHE: 'AVAX',
    BNB: 'BNB',
    BUSD: 'BUSD',
    CELO: 'CELO',
    DAI: 'DAI',
    GNOSIS: 'XDAI',
    ETH: 'ETH',
    FANTOM: 'FTM',
    HARMONY: 'ONE',
    PALM: 'PALM',
    MATIC: 'MATIC',
    POL: 'POL',
    TEST_ETH: 'TESTETH',
    USDC: 'USDC',
    USDT: 'USDT',
    WETH: 'WETH',
    OPTIMISM: 'ETH',
    CRONOS: 'CRO',
    GLIMMER: 'GLMR',
    MOONRIVER: 'MOVR',
    ONE: 'ONE',
    SOL: 'SOL',
    SEI: 'SEI',
    BTC: 'BTC',
};
const ETH_SWAPS_TOKEN_OBJECT = {
    symbol: CURRENCY_SYMBOLS.ETH,
    name: 'Ether',
    address: DEFAULT_TOKEN_ADDRESS,
    decimals: 18,
    iconUrl: '',
};
const BNB_SWAPS_TOKEN_OBJECT = {
    symbol: CURRENCY_SYMBOLS.BNB,
    name: 'Binance Coin',
    address: DEFAULT_TOKEN_ADDRESS,
    decimals: 18,
    iconUrl: '',
};
const MATIC_SWAPS_TOKEN_OBJECT = {
    symbol: CURRENCY_SYMBOLS.POL,
    name: 'Polygon',
    address: DEFAULT_TOKEN_ADDRESS,
    decimals: 18,
    iconUrl: '',
};
const AVAX_SWAPS_TOKEN_OBJECT = {
    symbol: CURRENCY_SYMBOLS.AVALANCHE,
    name: 'Avalanche',
    address: DEFAULT_TOKEN_ADDRESS,
    decimals: 18,
    iconUrl: '',
};
const TEST_ETH_SWAPS_TOKEN_OBJECT = {
    symbol: CURRENCY_SYMBOLS.TEST_ETH,
    name: 'Test Ether',
    address: DEFAULT_TOKEN_ADDRESS,
    decimals: 18,
    iconUrl: '',
};
const GOERLI_SWAPS_TOKEN_OBJECT = {
    symbol: CURRENCY_SYMBOLS.ETH,
    name: 'Ether',
    address: DEFAULT_TOKEN_ADDRESS,
    decimals: 18,
    iconUrl: '',
};
const SEPOLIA_SWAPS_TOKEN_OBJECT = {
    symbol: CURRENCY_SYMBOLS.ETH,
    name: 'Ether',
    address: DEFAULT_TOKEN_ADDRESS,
    decimals: 18,
    iconUrl: '',
};
const ARBITRUM_SWAPS_TOKEN_OBJECT = {
    ...ETH_SWAPS_TOKEN_OBJECT,
};
const OPTIMISM_SWAPS_TOKEN_OBJECT = {
    ...ETH_SWAPS_TOKEN_OBJECT,
};
const ZKSYNC_ERA_SWAPS_TOKEN_OBJECT = {
    ...ETH_SWAPS_TOKEN_OBJECT,
};
const LINEA_SWAPS_TOKEN_OBJECT = {
    ...ETH_SWAPS_TOKEN_OBJECT,
};
const BASE_SWAPS_TOKEN_OBJECT = {
    ...ETH_SWAPS_TOKEN_OBJECT,
};
const SOLANA_SWAPS_TOKEN_OBJECT = {
    symbol: CURRENCY_SYMBOLS.SOL,
    name: 'Solana',
    address: DEFAULT_TOKEN_ADDRESS,
    decimals: 9,
    iconUrl: '',
};
const BTC_SWAPS_TOKEN_OBJECT = {
    symbol: CURRENCY_SYMBOLS.BTC,
    name: 'Bitcoin',
    address: DEFAULT_TOKEN_ADDRESS,
    decimals: 8,
    iconUrl: '',
};
const SEI_SWAPS_TOKEN_OBJECT = {
    symbol: CURRENCY_SYMBOLS.SEI,
    name: 'Sei',
    address: DEFAULT_TOKEN_ADDRESS,
    decimals: 18,
    iconUrl: '',
};
const SWAPS_TESTNET_CHAIN_ID = '0x539';
exports.SWAPS_CHAINID_DEFAULT_TOKEN_MAP = {
    [chains_1.CHAIN_IDS.MAINNET]: ETH_SWAPS_TOKEN_OBJECT,
    [SWAPS_TESTNET_CHAIN_ID]: TEST_ETH_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.BSC]: BNB_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.POLYGON]: MATIC_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.GOERLI]: GOERLI_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.SEPOLIA]: SEPOLIA_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.AVALANCHE]: AVAX_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.OPTIMISM]: OPTIMISM_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.ARBITRUM]: ARBITRUM_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.ZKSYNC_ERA]: ZKSYNC_ERA_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.LINEA_MAINNET]: LINEA_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.BASE]: BASE_SWAPS_TOKEN_OBJECT,
    [chains_1.CHAIN_IDS.SEI]: SEI_SWAPS_TOKEN_OBJECT,
    [keyring_api_1.SolScope.Mainnet]: SOLANA_SWAPS_TOKEN_OBJECT,
    [keyring_api_1.BtcScope.Mainnet]: BTC_SWAPS_TOKEN_OBJECT,
};
/**
 * A map of native currency symbols to their SLIP-44 representation
 * From {@link https://github.com/satoshilabs/slips/blob/master/slip-0044.md}
 */
exports.SYMBOL_TO_SLIP44_MAP = {
    SOL: 'slip44:501',
    BTC: 'slip44:0',
    ETH: 'slip44:60',
    POL: 'slip44:966',
    BNB: 'slip44:714',
    AVAX: 'slip44:9000',
    TESTETH: 'slip44:60',
    SEI: 'slip44:19000118',
};
//# sourceMappingURL=tokens.cjs.map