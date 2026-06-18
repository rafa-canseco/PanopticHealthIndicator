import type { Address } from 'viem'

export const ETHEREUM_CHAIN_ID = 1n
export const DEFAULT_PUBLIC_ETHEREUM_RPC_URL = 'https://ethereum-rpc.publicnode.com'

export const SPCXX_MARKET = {
  name: 'wSPCXx / USDC',
  chain: 'Ethereum',
  chainId: ETHEREUM_CHAIN_ID,
  amm: 'Uniswap v4',
  feeBps: 5,
  panopticPool: '0x0f34e6fCda264349Db10d445BD95f529cbe88090' as Address,
  wSpcxx: '0x8e2eeD8b8B5E13Ea7BF38e50d7821d2C57309072' as Address,
  spcxxUnderlying: '0x68fa48B1C2FE52b3D776E1953e0E782b5044Ce28' as Address,
  usdc: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48' as Address,
} as const

export const DEFAULT_THRESHOLDS = {
  lowTvlUsd: 250_000,
  watchTvlUsd: 1_000_000,
  highUtilizationBps: 8_000,
  watchUtilizationBps: 6_000,
  highApyPct: 40,
  watchApyPct: 15,
  maxPriceMovePct24h: 12,
} as const
