import type { RawMarketData } from './types'

export function getFixtureMarketData(): RawMarketData {
  return {
    marketName: 'wSPCXx / USDC',
    chain: 'Ethereum',
    amm: 'Uniswap v4',
    feeBps: 5,
    currentPriceUsd: null,
    marketTvlUsd: 620_000,
    token0Symbol: 'wSPCXx',
    token1Symbol: 'USDC',
    token0DepositApyPct: 34.8,
    token1DepositApyPct: 7.2,
    token0UtilizationBps: 6_850,
    token1UtilizationBps: 2_900,
    uniswapLiquidity: null,
    safeMode: 'active',
    blockNumber: null,
    observedAt: new Date().toISOString(),
    source: 'fixture',
  }
}
