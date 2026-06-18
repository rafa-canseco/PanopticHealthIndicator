# Panoptic V2 Market Health SDK Example

## Objective

Build a developer-facing Panoptic V2 market-health example using the Panoptic SDK, with the `wSPCXx / USDC` market on Ethereum as the first concrete case study.

The project should be more than an external dashboard. It should feel like something that could help the Panoptic developer ecosystem: a small reusable market-health library, a working `wSPCXx / USDC` example, a simple dashboard, a CLI, and documentation explaining how builders can monitor any Panoptic V2 market.

The goal is to demonstrate practical ownership of a production-style feature aligned with Panoptic's Fullstack Software Engineer role: frontend UX, protocol data integration, SDK usage, real-time analytics, risk monitoring, developer ergonomics, and clear product thinking around complex DeFi primitives.

Use Bun for package management, scripts, and local development.

## Why This Is Useful

Panoptic V2 lets users do more than swap tokenized assets. For `SPCXx`, users can:

- swap into tokenized SpaceX exposure;
- lend `wSPCXx` or `USDC` to earn yield;
- borrow assets;
- provide liquidity;
- trade options;
- short exposure;
- run volatility strategies.

That makes the market powerful, but also harder to reason about. A high APY, such as the `wSPCXx` deposit APY shown in the app, is not automatically “free yield.” It may reflect borrow demand, volatility, thin liquidity, imbalance, or liquidation risk.

The example should answer a simple question:

> Is the `wSPCXx / USDC` Panoptic market healthy, stressed, or becoming risky?

## Why This Aligns With Panoptic

Panoptic is currently pushing `SPCXx` as a launch use case for V2. Their messaging emphasizes that tokenization is only the first step; the bigger opportunity is building complete markets around tokenized assets: spot, lending, borrowing, options, shorting, and volatility harvesting.

This project supports that narrative by making the health of such a market visible and by showing other builders how to build analytics, alerting, or automation on top of Panoptic V2.

It also maps directly to the Fullstack Software Engineer role:

- Product/frontend engineering: present complex lending/options data in a simple, polished UI.
- Data/protocol integration: query smart contracts, SDK helpers, subgraph/RPC data, and protocol metrics.
- Automation/backend systems: create a data layer that can later power alerts or bots.
- System ownership: ship an end-to-end feature from protocol research to deployed UI.
- Risk monitoring: surface early warning signs in a live derivatives/lending market.

## Key Links

### Panoptic Product and V2 Context

- Panoptic homepage: https://panoptic.xyz/
- Panoptic app: https://app.panoptic.xyz/home/ethereum
- Trade SPCXx Onchain: https://panoptic.xyz/blog/trade-spcxx-onchain
- Panoptic V2 Codebase announcement: https://panoptic.xyz/blog/panoptic-v2-codebase
- Smart contracts overview: https://panoptic.xyz/docs/contracts/smart-contracts-overview
- Deployment addresses: https://panoptic.xyz/docs/contracts/deployment-addresses
- Security audits: https://panoptic.xyz/docs/security/security_audits
- Bug bounties: https://panoptic.xyz/docs/security/bug-bounties

### Repositories

- Panoptic V2 core: https://github.com/panoptic-labs/panoptic-v2-core
- Panoptic SDK: https://github.com/panoptic-labs/panoptic-sdk
- Panoptic GitHub organization: https://github.com/orgs/panoptic-labs/repositories

### Audit / Security Context

- Obsidian Panoptic V2 audit report: https://github.com/ObsidianAudits/audits/blob/main/2026-05-panoptic-v2.pdf
- Code4rena Panoptic Next Core report: https://code4rena.com/reports/2025-12-panoptic-next-core

### Tokenized Asset Context

- Panoptic states that `SPCXx` is a tokenized representation of SpaceX issued by Backed Assets via xStocks, not SpaceX common stock itself.
- The project should avoid implying ownership of SpaceX equity.
- The UI and README should be careful around jurisdictional and risk language.

## Primary Scope

Build a focused SDK example + app that tracks the `wSPCXx / USDC` market.

### Deliverables

1. Reusable market-health module
   - Preferred location: `packages/market-health`
   - Simpler acceptable location: `src/lib/marketHealth`
   - It should expose typed helpers for reading, normalizing, and scoring Panoptic V2 market data.

2. SPCXx example
   - Preferred location: `examples/spcxx-health-monitor`
   - Uses `wSPCXx / USDC` as the first real market example.
   - Should be easy to copy and adapt for other Panoptic V2 markets.

3. Simple dashboard
   - Shows market health, risk cards, key metrics, and latest events.
   - Should be practical and operator-friendly, not a marketing page.

4. CLI
   - Use Bun scripts.
   - Target command: `bun run monitor:spcxx`
   - Outputs a readable market-health snapshot in the terminal.

5. Documentation
   - README explaining how to monitor a Panoptic V2 market.
   - Section explaining how to extend from `wSPCXx / USDC` to another market.
   - Section called `Potential SDK gaps found while building this`.

6. Outreach framing
   - The project should support this message:

> I built this both as a launch-support monitor for SPCXx and as a developer-facing SDK example for anyone building analytics, alerting, or automation on Panoptic V2.

### Required Features

1. Market summary
   - Market name: `wSPCXx / USDC`
   - Chain: Ethereum
   - AMM: Uniswap v4 if confirmed from app/protocol data
   - Fee tier: 5 bps if confirmed from app/protocol data
   - Current price
   - Market TVL
   - Deposit APY for `wSPCXx`
   - Deposit APY for `USDC`

2. Health status
   - Show one top-level status: `Healthy`, `Watch`, or `Stressed`.
   - Make the scoring transparent and simple.
   - Example factors:
     - low TVL;
     - APY spike;
     - high utilization;
     - large liquidity withdrawal;
     - price movement/depeg signal;
     - liquidation or force-exercise activity;
     - oracle/safe-mode signal if available.

3. Risk cards
   - Liquidity risk
   - Borrow/utilization risk
   - Yield sustainability risk
   - Price/depeg risk
   - Liquidation/forced-exercise risk

4. Event timeline
   - Deposits
   - Withdrawals
   - Borrowing/lending changes
   - APY changes
   - Large liquidity changes
   - Liquidations or force exercises if accessible

5. Developer-friendly architecture
   - Separate protocol data reads from UI rendering.
   - Provide reusable modules, for example:
     - `packages/market-health/src/readMarket.ts`
     - `packages/market-health/src/healthScore.ts`
     - `packages/market-health/src/types.ts`
   - Keep the first version easy to extend to other Panoptic V2 markets.

## Preferred Technical Direction

Use TypeScript and Bun. Prefer the Panoptic SDK where possible. If the SDK does not expose the exact data needed, use direct contract reads or subgraph/API reads and document the gap clearly in `Potential SDK gaps found while building this`.

Suggested stack:

- TypeScript
- Bun
- React or Remix if building a web app
- Tailwind for UI
- viem/wagmi for contract reads if needed
- Panoptic SDK for protocol abstractions if available
- A small backend/data script only if needed for indexing or caching

## UX Direction

The UI should be quiet, practical, and operator-friendly. It should not look like a marketing landing page.

First screen should show:

- market name;
- health status;
- main metrics;
- risk cards;
- latest events.

The user should immediately understand whether the market is normal, worth watching, or stressed.

## Suggested Implementation Steps

1. Inspect the Panoptic SDK and identify available helpers for market data, pools, APYs, collateral trackers, and positions.
2. Inspect Panoptic V2 deployment addresses and identify the relevant contracts for Ethereum.
3. Locate the `wSPCXx / USDC` market source of truth:
   - app data;
   - SDK config;
   - subgraph;
   - factory event;
   - direct contract call.
4. Create the market-health module.
5. Build a minimal data reader that outputs a JSON snapshot of market metrics.
6. Build a simple health scoring function.
7. Add `bun run monitor:spcxx`.
8. Build the UI around the same market-health module.
9. Add README instructions for running locally.
10. Add a short “How to extend this to another Panoptic V2 market” section.
11. Add `Potential SDK gaps found while building this`.

## Non-Goals

- Do not build a trading bot in the first version.
- Do not submit or imply investment advice.
- Do not make claims that `SPCXx` is SpaceX stock.
- Do not bypass jurisdictional restrictions.
- Do not focus on finding an exploit unless a serious issue is discovered naturally. If a vulnerability is found, report it privately through the appropriate channel.

## Success Criteria

A strong first version should let someone from Panoptic see, within 30 seconds:

- that the project understands their SPCXx launch narrative;
- that the project uses or meaningfully evaluates their SDK/protocol data;
- that the feature is useful for a real V2 market;
- that the implementation shows fullstack ownership;
- that the UI makes complex options/lending risk understandable.

## Outreach Positioning

Use this framing when sharing the project:

> I saw the SPCXx launch and wanted to build something aligned with the role: a small fullstack Panoptic V2 market-health monitor. It uses public protocol data and SDK patterns to track the `wSPCXx / USDC` market, summarize lending/liquidity/risk conditions, and expose a simple UI for users or operators. I focused on the kind of production surface mentioned in the role: protocol data, real-time analytics, risk monitoring, and UX around complex DeFi primitives.

## Initial Product Name Ideas

- Panoptic V2 Market Health SDK Example
- SPCXx Market Health
- Panoptic Market Health
- Panoptic V2 Market Health Dashboard
- wSPCXx / USDC Health Monitor

## Future Ideas

These are intentionally out of scope for the first version, but they are strong follow-ups if the first project lands well.

### 1. Liquidation / Solvency Watcher

More technical and closer to the automation/backend part of the role.

Build a watcher that detects:

- positions close to liquidation;
- markets where oracle or safe-mode signals matter;
- accounts with low collateral;
- large utilization changes;
- liquidation opportunities or liquidation-risk clusters.

Why this matters: it connects directly with Panoptic's need for liquidation bots and secure handling of undercollateralized positions. It is harder than the market-health dashboard, but more impressive if executed well.

### 2. Vault Performance Monitor

Also highly aligned because Panoptic's homepage and V2 launch push vaults heavily.

Track and present:

- share price;
- vault APY;
- deposits and withdrawals;
- strategy exposure;
- drawdown;
- fees;
- historical performance.

Why this matters: this may be more valuable to end users than the SPCXx monitor, but it is less directly tied to the current SPCXx launch narrative.
