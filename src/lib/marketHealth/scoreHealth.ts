import { DEFAULT_THRESHOLDS } from './config'
import { clamp, formatBpsAsPct, formatPct, formatUsd } from './format'
import type { HealthStatus, MarketEvent, MarketHealthSnapshot, RawMarketData, RiskCard } from './types'

function riskLevel(impact: number): RiskCard['level'] {
  if (impact >= 24) return 'high'
  if (impact >= 12) return 'medium'
  return 'low'
}

function statusFromScore(score: number): HealthStatus {
  if (score >= 75) return 'Healthy'
  if (score >= 50) return 'Watch'
  return 'Stressed'
}

export function scoreMarketHealth(raw: RawMarketData): MarketHealthSnapshot {
  const risks: RiskCard[] = []

  let liquidityImpact = 0
  if (raw.marketTvlUsd === null) {
    liquidityImpact = 12
  } else if (raw.marketTvlUsd < DEFAULT_THRESHOLDS.lowTvlUsd) {
    liquidityImpact = 30
  } else if (raw.marketTvlUsd < DEFAULT_THRESHOLDS.watchTvlUsd) {
    liquidityImpact = 16
  }
  risks.push({
    id: 'liquidity',
    title: 'Liquidity risk',
    level: riskLevel(liquidityImpact),
    scoreImpact: liquidityImpact,
    reason:
      raw.marketTvlUsd === null
        ? 'TVL is not available from the current read path yet.'
        : `Estimated market TVL is ${formatUsd(raw.marketTvlUsd)}.`,
  })

  const maxUtilization = Math.max(raw.token0UtilizationBps ?? 0, raw.token1UtilizationBps ?? 0)
  const utilizationImpact =
    maxUtilization >= DEFAULT_THRESHOLDS.highUtilizationBps
      ? 26
      : maxUtilization >= DEFAULT_THRESHOLDS.watchUtilizationBps
        ? 14
        : 4
  risks.push({
    id: 'utilization',
    title: 'Borrow/utilization risk',
    level: riskLevel(utilizationImpact),
    scoreImpact: utilizationImpact,
    reason: `Highest side utilization is ${formatBpsAsPct(maxUtilization)}.`,
  })

  const maxApy = Math.max(raw.token0DepositApyPct ?? 0, raw.token1DepositApyPct ?? 0)
  const yieldImpact =
    maxApy >= DEFAULT_THRESHOLDS.highApyPct ? 25 : maxApy >= DEFAULT_THRESHOLDS.watchApyPct ? 13 : 3
  risks.push({
    id: 'yield',
    title: 'Yield sustainability risk',
    level: riskLevel(yieldImpact),
    scoreImpact: yieldImpact,
    reason: `Highest deposit APY is ${formatPct(maxApy)}; elevated APY can reflect borrow demand or thin liquidity.`,
  })

  const priceImpact = raw.currentPriceUsd === null ? 10 : 5
  risks.push({
    id: 'price',
    title: 'Price/depeg risk',
    level: riskLevel(priceImpact),
    scoreImpact: priceImpact,
    reason:
      raw.currentPriceUsd === null
        ? 'Current price is not available yet; add oracle/spot comparison next.'
        : `Current implied price is ${formatUsd(raw.currentPriceUsd)}.`,
  })

  const systemImpact = raw.safeMode === 'paused' ? 35 : raw.safeMode === 'low_liquidity' ? 22 : 0
  risks.push({
    id: 'liquidation-system',
    title: 'Liquidation/forced-exercise risk',
    level: riskLevel(systemImpact),
    scoreImpact: systemImpact,
    reason:
      raw.safeMode === 'active'
        ? 'Pool safe-mode status is active.'
        : `Pool safe-mode status is ${raw.safeMode}.`,
  })

  const score = clamp(
    100 - risks.reduce((total, risk) => total + risk.scoreImpact, 0),
    0,
    100,
  )
  const status = statusFromScore(score)
  const events: MarketEvent[] = [
    {
      id: 'snapshot',
      timestamp: raw.observedAt,
      type: 'system',
      label: raw.source === 'live' ? 'Live market read completed' : 'Fixture snapshot loaded',
      detail:
        raw.source === 'live'
          ? `Read Panoptic pool at block ${raw.blockNumber ?? 'unknown'}.`
          : 'Set ETHEREUM_RPC_URL or VITE_ETHEREUM_RPC_URL to read live mainnet data.',
      severity: raw.source === 'live' ? 'low' : 'medium',
    },
  ]

  return {
    ...raw,
    status,
    score,
    summary:
      status === 'Healthy'
        ? 'No major stress signal is visible in the current snapshot.'
        : status === 'Watch'
          ? 'Some market conditions deserve monitoring before treating APY as durable yield.'
          : 'Multiple stress signals are present; operators should inspect liquidity, utilization, and safety state.',
    metrics: [
      { label: 'wSPCXx price', value: formatUsd(raw.currentPriceUsd), detail: 'USDC per wSPCXx' },
      { label: 'Market TVL', value: formatUsd(raw.marketTvlUsd), detail: 'Pool-side estimate' },
      { label: 'wSPCXx APY', value: formatPct(raw.token0DepositApyPct), detail: 'Deposit supply rate' },
      { label: 'USDC APY', value: formatPct(raw.token1DepositApyPct), detail: 'Deposit supply rate' },
      { label: 'wSPCXx utilization', value: formatBpsAsPct(raw.token0UtilizationBps), detail: raw.token0Symbol },
      { label: 'USDC utilization', value: formatBpsAsPct(raw.token1UtilizationBps), detail: raw.token1Symbol },
      { label: 'Safe mode', value: raw.safeMode, detail: raw.source },
    ],
    risks,
    events,
  }
}
