import { getPool, getPricesAtTick } from '@panoptic-eng/sdk/v2'
import { createPublicClient, formatUnits, http } from 'viem'
import { mainnet } from 'viem/chains'

import { DEFAULT_PUBLIC_ETHEREUM_RPC_URL, SPCXX_MARKET } from './config'
import { getFixtureMarketData } from './fixture'
import type { MarketHealthSnapshot, RawMarketData } from './types'
import { scoreMarketHealth } from './scoreHealth'

export interface ReadMarketHealthParams {
  rpcUrl?: string
}

function wadToPct(value: bigint): number {
  return Number(formatUnits(value, 18)) * 100
}

function estimateTvlUsd(raw: {
  token0TotalAssets: bigint
  token1TotalAssets: bigint
  token0Decimals: bigint
  token1Decimals: bigint
  token0UsdPrice: number
}): number {
  const token1Usd = Number(formatUnits(raw.token1TotalAssets, Number(raw.token1Decimals)))
  const token0Usd =
    Number(formatUnits(raw.token0TotalAssets, Number(raw.token0Decimals))) * raw.token0UsdPrice
  return token0Usd + token1Usd
}

function parseSdkPrice(value: string): number | null {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null
}

export async function readSpcxxRawMarketData(
  params: ReadMarketHealthParams = {},
): Promise<RawMarketData> {
  const rpcUrl = params.rpcUrl ?? DEFAULT_PUBLIC_ETHEREUM_RPC_URL

  const client = createPublicClient({
    chain: mainnet,
    transport: http(rpcUrl),
  })

  const pool = await getPool({
    client,
    poolAddress: SPCXX_MARKET.panopticPool,
    chainId: SPCXX_MARKET.chainId,
  })
  const prices = getPricesAtTick(
    pool.currentTick,
    pool.collateralTracker0.decimals,
    pool.collateralTracker1.decimals,
    8n,
  )
  const token0UsdPrice = parseSdkPrice(prices.token1PerToken0)

  return {
    marketName: SPCXX_MARKET.name,
    chain: SPCXX_MARKET.chain,
    amm: pool.metadata.isV4 ? 'Uniswap v4' : 'Uniswap v3',
    feeBps: Number(pool.metadata.fee) / 100,
    currentPriceUsd: token0UsdPrice,
    marketTvlUsd:
      token0UsdPrice === null
        ? null
        : estimateTvlUsd({
            token0TotalAssets: pool.collateralTracker0.totalAssets,
            token1TotalAssets: pool.collateralTracker1.totalAssets,
            token0Decimals: pool.collateralTracker0.decimals,
            token1Decimals: pool.collateralTracker1.decimals,
            token0UsdPrice,
          }),
    token0Symbol: pool.collateralTracker0.symbol,
    token1Symbol: pool.collateralTracker1.symbol,
    token0DepositApyPct: wadToPct(pool.collateralTracker0.supplyRate),
    token1DepositApyPct: wadToPct(pool.collateralTracker1.supplyRate),
    token0UtilizationBps: Number(pool.collateralTracker0.utilization),
    token1UtilizationBps: Number(pool.collateralTracker1.utilization),
    uniswapLiquidity: pool.uniswapPoolLiquidity.toString(),
    safeMode: pool.healthStatus,
    blockNumber: pool._meta.blockNumber.toString(),
    observedAt: new Date(Number(pool._meta.blockTimestamp) * 1000).toISOString(),
    source: 'live',
  }
}

export async function readSpcxxMarketHealth(
  params: ReadMarketHealthParams = {},
): Promise<MarketHealthSnapshot> {
  const raw = await readSpcxxRawMarketData(params).catch((error: unknown) => {
    console.warn('Live Panoptic market read failed; falling back to fixture data.', error)
    return getFixtureMarketData()
  })
  return scoreMarketHealth(raw)
}
