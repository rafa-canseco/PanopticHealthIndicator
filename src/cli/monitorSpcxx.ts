import { readSpcxxMarketHealth } from '../lib/marketHealth'

const rpcUrl = Bun.env.ETHEREUM_RPC_URL
const snapshot = await readSpcxxMarketHealth({ rpcUrl })

console.log(`\n${snapshot.marketName} Health Snapshot`)
console.log('='.repeat(42))
console.log(`Status: ${snapshot.status} (${snapshot.score}/100)`)
console.log(`Source: ${snapshot.source}`)
console.log(`Chain: ${snapshot.chain}`)
console.log(`AMM: ${snapshot.amm} (${snapshot.feeBps} bps)`)
console.log(`Observed: ${snapshot.observedAt}`)
if (snapshot.blockNumber) console.log(`Block: ${snapshot.blockNumber}`)

console.log('\nMetrics')
for (const metric of snapshot.metrics) {
  console.log(`- ${metric.label}: ${metric.value}${metric.detail ? ` (${metric.detail})` : ''}`)
}

console.log('\nRisks')
for (const risk of snapshot.risks) {
  console.log(`- [${risk.level}] ${risk.title}: ${risk.reason}`)
}

console.log('\nSummary')
console.log(snapshot.summary)
if (snapshot.source === 'fixture') {
  console.log('\nTip: the public RPC failed. Set ETHEREUM_RPC_URL to use your own Ethereum RPC.')
}
