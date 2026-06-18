import type { Address } from 'viem'

export const MAINNET_CHAIN_ID = 1n
export const SEPOLIA_CHAIN_ID = 11155111n
export const BASE_CHAIN_ID = 8453n

export interface EthUsdc5BpsMarket {
  currency0: Address
  currency1: Address
}

export interface HypoVaultVaultAddresses {
  usdcPlpVault: Address
  wethPlpVault: Address
}

export interface HypoVaultCoreAddresses {
  [key: string]: Address
}

export interface HypoVaultManagerAddresses {
  [key: string]: Address
}

export interface HypoVaultManagerTurnkeySigners {
  [key: string]: Address
}

export interface PanopticPoolAddresses {
  panopticPool: Address
}

export interface PanopticV2Addresses {
  [key: string]: Address | PanopticPoolAddresses | undefined
}

export interface ChainDeployment {
  panoptic: {
    pool: PanopticPoolAddresses
  }
  hypovault: {
    vaults: HypoVaultVaultAddresses
  }
  markets?: {
    ethUsdc5Bps?: EthUsdc5BpsMarket
  }
}

const zero = '0x0000000000000000000000000000000000000000' as Address

export const MAINNET_DEPLOYMENT: ChainDeployment = {
  panoptic: { pool: { panopticPool: zero } },
  hypovault: { vaults: { usdcPlpVault: zero, wethPlpVault: zero } },
  markets: {
    ethUsdc5Bps: {
      currency0: zero,
      currency1: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    },
  },
}

export const SEPOLIA_DEPLOYMENT: ChainDeployment = MAINNET_DEPLOYMENT
export const BASE_DEPLOYMENT: ChainDeployment = MAINNET_DEPLOYMENT

export const MAINNET_PANOPTIC_V2_ADDRESSES: PanopticV2Addresses = {}
export const SEPOLIA_PANOPTIC_V2_ADDRESSES: PanopticV2Addresses = {}
export const BASE_PANOPTIC_V2_ADDRESSES: PanopticV2Addresses = {}
export const SEPOLIA_ETH_USDC_5BPS_MARKET = MAINNET_DEPLOYMENT.markets?.ethUsdc5Bps
export const BASE_ETH_USDC_5BPS_MARKET = MAINNET_DEPLOYMENT.markets?.ethUsdc5Bps
export const SEPOLIA_HYPOVAULT_ADDRESSES = SEPOLIA_DEPLOYMENT.hypovault.vaults
export const BASE_HYPOVAULT_ADDRESSES = BASE_DEPLOYMENT.hypovault.vaults
export const SEPOLIA_HYPOVAULT_CORE_ADDRESSES: HypoVaultCoreAddresses = {}
export const BASE_HYPOVAULT_CORE_ADDRESSES: HypoVaultCoreAddresses = {}
export const SEPOLIA_HYPOVAULT_MANAGER_ADDRESSES: HypoVaultManagerAddresses = {}
export const BASE_HYPOVAULT_MANAGER_ADDRESSES: HypoVaultManagerAddresses = {}
export const SEPOLIA_HYPOVAULT_MANAGER_TURNKEY_SIGNERS: HypoVaultManagerTurnkeySigners = {}
export const BASE_HYPOVAULT_MANAGER_TURNKEY_SIGNERS: HypoVaultManagerTurnkeySigners = {}
export const SEPOLIA_PANOPTIC_POOL_ADDRESSES = SEPOLIA_DEPLOYMENT.panoptic.pool
export const BASE_PANOPTIC_POOL_ADDRESSES = BASE_DEPLOYMENT.panoptic.pool

export const CHAIN_DEPLOYMENTS: Record<string, ChainDeployment> = {
  [MAINNET_CHAIN_ID.toString()]: MAINNET_DEPLOYMENT,
  [SEPOLIA_CHAIN_ID.toString()]: SEPOLIA_DEPLOYMENT,
  [BASE_CHAIN_ID.toString()]: BASE_DEPLOYMENT,
}

export function getChainDeployment(chainId: bigint): ChainDeployment | undefined {
  return CHAIN_DEPLOYMENTS[chainId.toString()]
}

export function requireChainDeployment(chainId: bigint): ChainDeployment {
  const deployment = getChainDeployment(chainId)
  if (!deployment) throw new Error(`Unsupported chain: ${chainId}`)
  return deployment
}

export function isSupportedChain(chainId: bigint): boolean {
  return getChainDeployment(chainId) !== undefined
}

export function getEthUsdcMarket(deployment: ChainDeployment): EthUsdc5BpsMarket {
  const market = deployment.markets?.ethUsdc5Bps
  if (!market) throw new Error('ETH/USDC market is not configured')
  return market
}
