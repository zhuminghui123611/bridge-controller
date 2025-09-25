"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NETWORK_TO_NAME_MAP = exports.SEI_DISPLAY_NAME = exports.MODE_DISPLAY_NAME = exports.MODE_SEPOLIA_DISPLAY_NAME = exports.SONEIUM_DISPLAY_NAME = exports.INK_DISPLAY_NAME = exports.INK_SEPOLIA_DISPLAY_NAME = exports.LISK_SEPOLIA_DISPLAY_NAME = exports.LISK_DISPLAY_NAME = exports.METACHAIN_ONE_DISPLAY_NAME = exports.BERACHAIN_DISPLAY_NAME = exports.OP_BNB_DISPLAY_NAME = exports.SCROLL_SEPOLIA_DISPLAY_NAME = exports.SCROLL_DISPLAY_NAME = exports.MOONRIVER_DISPLAY_NAME = exports.MOONBEAM_DISPLAY_NAME = exports.POLYGON_ZKEVM_DISPLAY_NAME = exports.CRONOS_DISPLAY_NAME = exports.AURORA_DISPLAY_NAME = exports.BASE_DISPLAY_NAME = exports.ZK_SYNC_ERA_DISPLAY_NAME = exports.GNOSIS_DISPLAY_NAME = exports.CELO_DISPLAY_NAME = exports.PALM_DISPLAY_NAME = exports.HARMONY_DISPLAY_NAME = exports.FANTOM_DISPLAY_NAME = exports.OPTIMISM_DISPLAY_NAME = exports.BNB_DISPLAY_NAME = exports.ARBITRUM_DISPLAY_NAME = exports.AVALANCHE_DISPLAY_NAME = exports.POLYGON_DISPLAY_NAME = exports.BSC_DISPLAY_NAME = exports.LOCALHOST_DISPLAY_NAME = exports.LINEA_MAINNET_DISPLAY_NAME = exports.LINEA_SEPOLIA_DISPLAY_NAME = exports.LINEA_GOERLI_DISPLAY_NAME = exports.SEPOLIA_DISPLAY_NAME = exports.GOERLI_DISPLAY_NAME = exports.MAINNET_DISPLAY_NAME = exports.NETWORK_TYPES = exports.CHAIN_IDS = void 0;
/**
 * An object containing all of the chain ids for networks both built in and
 * those that we have added custom code to support our feature set.
 */
exports.CHAIN_IDS = {
    MAINNET: '0x1',
    GOERLI: '0x5',
    LOCALHOST: '0x539',
    BSC: '0x38',
    BSC_TESTNET: '0x61',
    OPTIMISM: '0xa',
    OPTIMISM_TESTNET: '0xaa37dc',
    OPTIMISM_GOERLI: '0x1a4',
    BASE: '0x2105',
    BASE_TESTNET: '0x14a33',
    OPBNB: '0xcc',
    OPBNB_TESTNET: '0x15eb',
    POLYGON: '0x89',
    POLYGON_TESTNET: '0x13881',
    AVALANCHE: '0xa86a',
    AVALANCHE_TESTNET: '0xa869',
    FANTOM: '0xfa',
    FANTOM_TESTNET: '0xfa2',
    CELO: '0xa4ec',
    ARBITRUM: '0xa4b1',
    HARMONY: '0x63564c40',
    PALM: '0x2a15c308d',
    SEPOLIA: '0xaa36a7',
    HOLESKY: '0x4268',
    LINEA_GOERLI: '0xe704',
    LINEA_SEPOLIA: '0xe705',
    AMOY: '0x13882',
    BASE_SEPOLIA: '0x14a34',
    BLAST_SEPOLIA: '0xa0c71fd',
    OPTIMISM_SEPOLIA: '0xaa37dc',
    PALM_TESTNET: '0x2a15c3083',
    CELO_TESTNET: '0xaef3',
    ZK_SYNC_ERA_TESTNET: '0x12c',
    MANTA_SEPOLIA: '0x138b',
    UNICHAIN_SEPOLIA: '0x515',
    LINEA_MAINNET: '0xe708',
    AURORA: '0x4e454152',
    MOONBEAM: '0x504',
    MOONBEAM_TESTNET: '0x507',
    MOONRIVER: '0x505',
    CRONOS: '0x19',
    GNOSIS: '0x64',
    ZKSYNC_ERA: '0x144',
    TEST_ETH: '0x539',
    ARBITRUM_GOERLI: '0x66eed',
    BLAST: '0x13e31',
    FILECOIN: '0x13a',
    POLYGON_ZKEVM: '0x44d',
    SCROLL: '0x82750',
    SCROLL_SEPOLIA: '0x8274f',
    WETHIO: '0x4e',
    CHZ: '0x15b38',
    NUMBERS: '0x290b',
    SEI: '0x531',
    APE_TESTNET: '0x8157',
    APE_MAINNET: '0x8173',
    BERACHAIN: '0x138d5',
    METACHAIN_ONE: '0x1b6e6',
    ARBITRUM_SEPOLIA: '0x66eee',
    NEAR: '0x18d',
    NEAR_TESTNET: '0x18e',
    B3: '0x208d',
    B3_TESTNET: '0x7c9',
    GRAVITY_ALPHA_MAINNET: '0x659',
    GRAVITY_ALPHA_TESTNET_SEPOLIA: '0x34c1',
    LISK: '0x46f',
    LISK_SEPOLIA: '0x106a',
    INK_SEPOLIA: '0xba5eD',
    INK: '0xdef1',
    MODE_SEPOLIA: '0x397',
    MODE: '0x868b',
};
exports.NETWORK_TYPES = {
    GOERLI: 'goerli',
    LOCALHOST: 'localhost',
    MAINNET: 'mainnet',
    SEPOLIA: 'sepolia',
    LINEA_GOERLI: 'linea-goerli',
    LINEA_SEPOLIA: 'linea-sepolia',
    LINEA_MAINNET: 'linea-mainnet',
};
exports.MAINNET_DISPLAY_NAME = 'Ethereum Mainnet';
exports.GOERLI_DISPLAY_NAME = 'Goerli';
exports.SEPOLIA_DISPLAY_NAME = 'Sepolia';
exports.LINEA_GOERLI_DISPLAY_NAME = 'Linea Goerli';
exports.LINEA_SEPOLIA_DISPLAY_NAME = 'Linea Sepolia';
exports.LINEA_MAINNET_DISPLAY_NAME = 'Linea Mainnet';
exports.LOCALHOST_DISPLAY_NAME = 'Localhost 8545';
exports.BSC_DISPLAY_NAME = 'Binance Smart Chain';
exports.POLYGON_DISPLAY_NAME = 'Polygon';
exports.AVALANCHE_DISPLAY_NAME = 'Avalanche Network C-Chain';
exports.ARBITRUM_DISPLAY_NAME = 'Arbitrum One';
exports.BNB_DISPLAY_NAME = 'BNB Chain';
exports.OPTIMISM_DISPLAY_NAME = 'OP Mainnet';
exports.FANTOM_DISPLAY_NAME = 'Fantom Opera';
exports.HARMONY_DISPLAY_NAME = 'Harmony Mainnet Shard 0';
exports.PALM_DISPLAY_NAME = 'Palm';
exports.CELO_DISPLAY_NAME = 'Celo Mainnet';
exports.GNOSIS_DISPLAY_NAME = 'Gnosis';
exports.ZK_SYNC_ERA_DISPLAY_NAME = 'zkSync Era Mainnet';
exports.BASE_DISPLAY_NAME = 'Base Mainnet';
exports.AURORA_DISPLAY_NAME = 'Aurora Mainnet';
exports.CRONOS_DISPLAY_NAME = 'Cronos';
exports.POLYGON_ZKEVM_DISPLAY_NAME = 'Polygon zkEVM';
exports.MOONBEAM_DISPLAY_NAME = 'Moonbeam';
exports.MOONRIVER_DISPLAY_NAME = 'Moonriver';
exports.SCROLL_DISPLAY_NAME = 'Scroll';
exports.SCROLL_SEPOLIA_DISPLAY_NAME = 'Scroll Sepolia';
exports.OP_BNB_DISPLAY_NAME = 'opBNB';
exports.BERACHAIN_DISPLAY_NAME = 'Berachain Artio';
exports.METACHAIN_ONE_DISPLAY_NAME = 'Metachain One Mainnet';
exports.LISK_DISPLAY_NAME = 'Lisk';
exports.LISK_SEPOLIA_DISPLAY_NAME = 'Lisk Sepolia';
exports.INK_SEPOLIA_DISPLAY_NAME = 'Ink Sepolia';
exports.INK_DISPLAY_NAME = 'Ink Mainnet';
exports.SONEIUM_DISPLAY_NAME = 'Soneium Mainnet';
exports.MODE_SEPOLIA_DISPLAY_NAME = 'Mode Sepolia';
exports.MODE_DISPLAY_NAME = 'Mode Mainnet';
exports.SEI_DISPLAY_NAME = 'Sei Network';
exports.NETWORK_TO_NAME_MAP = {
    [exports.NETWORK_TYPES.GOERLI]: exports.GOERLI_DISPLAY_NAME,
    [exports.NETWORK_TYPES.MAINNET]: exports.MAINNET_DISPLAY_NAME,
    [exports.NETWORK_TYPES.LINEA_GOERLI]: exports.LINEA_GOERLI_DISPLAY_NAME,
    [exports.NETWORK_TYPES.LINEA_SEPOLIA]: exports.LINEA_SEPOLIA_DISPLAY_NAME,
    [exports.NETWORK_TYPES.LINEA_MAINNET]: exports.LINEA_MAINNET_DISPLAY_NAME,
    [exports.NETWORK_TYPES.LOCALHOST]: exports.LOCALHOST_DISPLAY_NAME,
    [exports.NETWORK_TYPES.SEPOLIA]: exports.SEPOLIA_DISPLAY_NAME,
    [exports.CHAIN_IDS.ARBITRUM]: exports.ARBITRUM_DISPLAY_NAME,
    [exports.CHAIN_IDS.AVALANCHE]: exports.AVALANCHE_DISPLAY_NAME,
    [exports.CHAIN_IDS.BSC]: exports.BSC_DISPLAY_NAME,
    [exports.CHAIN_IDS.BASE]: exports.BASE_DISPLAY_NAME,
    [exports.CHAIN_IDS.GOERLI]: exports.GOERLI_DISPLAY_NAME,
    [exports.CHAIN_IDS.MAINNET]: exports.MAINNET_DISPLAY_NAME,
    [exports.CHAIN_IDS.LINEA_GOERLI]: exports.LINEA_GOERLI_DISPLAY_NAME,
    [exports.CHAIN_IDS.LINEA_MAINNET]: exports.LINEA_MAINNET_DISPLAY_NAME,
    [exports.CHAIN_IDS.LINEA_SEPOLIA]: exports.LINEA_SEPOLIA_DISPLAY_NAME,
    [exports.CHAIN_IDS.LOCALHOST]: exports.LOCALHOST_DISPLAY_NAME,
    [exports.CHAIN_IDS.OPTIMISM]: exports.OPTIMISM_DISPLAY_NAME,
    [exports.CHAIN_IDS.POLYGON]: exports.POLYGON_DISPLAY_NAME,
    [exports.CHAIN_IDS.SCROLL]: exports.SCROLL_DISPLAY_NAME,
    [exports.CHAIN_IDS.SCROLL_SEPOLIA]: exports.SCROLL_SEPOLIA_DISPLAY_NAME,
    [exports.CHAIN_IDS.SEPOLIA]: exports.SEPOLIA_DISPLAY_NAME,
    [exports.CHAIN_IDS.OPBNB]: exports.OP_BNB_DISPLAY_NAME,
    [exports.CHAIN_IDS.ZKSYNC_ERA]: exports.ZK_SYNC_ERA_DISPLAY_NAME,
    [exports.CHAIN_IDS.BERACHAIN]: exports.BERACHAIN_DISPLAY_NAME,
    [exports.CHAIN_IDS.METACHAIN_ONE]: exports.METACHAIN_ONE_DISPLAY_NAME,
    [exports.CHAIN_IDS.LISK]: exports.LISK_DISPLAY_NAME,
    [exports.CHAIN_IDS.LISK_SEPOLIA]: exports.LISK_SEPOLIA_DISPLAY_NAME,
    [exports.CHAIN_IDS.SEI]: exports.SEI_DISPLAY_NAME,
};
//# sourceMappingURL=chains.cjs.map