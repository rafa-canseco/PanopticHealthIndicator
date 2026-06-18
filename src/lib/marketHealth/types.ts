export type HealthStatus = 'Healthy' | 'Watch' | 'Stressed'
export type RiskLevel = 'low' | 'medium' | 'high'
export type DataSource = 'live' | 'fixture'

export interface MarketMetric {
  label: string
  value: string
  detail?: string
}

export interface RiskCard {
  id: string
  title: string
  level: RiskLevel
  scoreImpact: number
  reason: string
}

export interface MarketEvent {
  id: string
  timestamp: string
  type: 'deposit' | 'withdrawal' | 'apy' | 'liquidity' | 'liquidation' | 'system'
  label: string
  detail: string
  severity: RiskLevel
}

export interface RawMarketData {
  marketName: string
  chain: string
  amm: string
  feeBps: number
  currentPriceUsd: number | null
  marketTvlUsd: number | null
  token0Symbol: string
  token1Symbol: string
  token0DepositApyPct: number | null
  token1DepositApyPct: number | null
  token0UtilizationBps: number | null
  token1UtilizationBps: number | null
  uniswapLiquidity: string | null
  safeMode: 'active' | 'low_liquidity' | 'paused' | 'unknown'
  blockNumber: string | null
  observedAt: string
  source: DataSource
}

export interface MarketHealthSnapshot extends RawMarketData {
  status: HealthStatus
  score: number
  summary: string
  metrics: MarketMetric[]
  risks: RiskCard[]
  events: MarketEvent[]
}
