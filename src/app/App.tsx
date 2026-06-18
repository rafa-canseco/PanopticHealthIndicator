import { Activity, AlertTriangle, BarChart3, CircleDollarSign, Database, Gauge, ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'

import { readSpcxxMarketHealth, type MarketHealthSnapshot, type RiskLevel } from '../lib/marketHealth'

const levelLabel: Record<RiskLevel, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

export function App() {
  const [snapshot, setSnapshot] = useState<MarketHealthSnapshot | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    readSpcxxMarketHealth({ rpcUrl: import.meta.env.VITE_ETHEREUM_RPC_URL })
      .then(setSnapshot)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Unknown market read error')
      })
  }, [])

  if (error) {
    return (
      <main className="app-shell">
        <section className="error-panel">
          <AlertTriangle />
          <div>
            <h1>Market read failed</h1>
            <p>{error}</p>
          </div>
        </section>
      </main>
    )
  }

  if (!snapshot) {
    return (
      <main className="app-shell">
        <section className="loading-panel">
          <Gauge className="spin" />
          <span>Reading Panoptic market health</span>
        </section>
      </main>
    )
  }

  return (
    <main className="app-shell">
      <section className="topbar">
        <div>
          <p className="eyebrow">Panoptic V2 Market Health</p>
          <h1>{snapshot.marketName}</h1>
          <p className="subtle">
            {snapshot.chain} · {snapshot.amm} · {snapshot.feeBps} bps · {snapshot.source}
          </p>
        </div>
        <div className={`status status-${snapshot.status.toLowerCase()}`}>
          <span>{snapshot.status}</span>
          <strong>{snapshot.score}</strong>
        </div>
      </section>

      <section className="summary-band">
        <div className="summary-copy">
          <ShieldCheck />
          <p>{snapshot.summary}</p>
        </div>
        <div className="block-meta">
          <span>Observed</span>
          <strong>{new Date(snapshot.observedAt).toLocaleString()}</strong>
        </div>
      </section>

      <section className="metric-grid" aria-label="Market metrics">
        {snapshot.metrics.map((metric, index) => {
          const icons = [CircleDollarSign, Activity, Activity, Gauge, Gauge, Database]
          const Icon = icons[index] ?? BarChart3
          return (
            <article className="metric" key={metric.label}>
              <Icon />
              <span>{metric.label}</span>
              <strong>{metric.value}</strong>
              {metric.detail ? <small>{metric.detail}</small> : null}
            </article>
          )
        })}
      </section>

      <section className="content-grid">
        <div className="panel">
          <div className="panel-heading">
            <h2>Risk Cards</h2>
            <span>Transparent scoring inputs</span>
          </div>
          <div className="risk-list">
            {snapshot.risks.map((risk) => (
              <article className={`risk risk-${risk.level}`} key={risk.id}>
                <div>
                  <h3>{risk.title}</h3>
                  <p>{risk.reason}</p>
                </div>
                <span>{levelLabel[risk.level]}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <h2>Latest Events</h2>
            <span>First pass timeline</span>
          </div>
          <div className="event-list">
            {snapshot.events.map((event) => (
              <article className="event" key={event.id}>
                <div className={`event-dot event-${event.severity}`} />
                <div>
                  <span>{event.label}</span>
                  <p>{event.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
