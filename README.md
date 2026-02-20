# VOOI Perps — Unified Perpetuals UI

A production-ready perpetuals trading interface (Hyperliquid-style) powered by the [VOOI Perps API](https://vooi.mintlify.app/quickstart). Trade across **Hyperliquid**, **Lighter**, and **Aster** from one UI.

## Features

- **Wallet auth** — Connect Ethereum wallet, sign in with EIP-191 message (no custodial keys)
- **Markets** — Browse all available perps markets with live prices
- **Orders** — Place market and limit orders; cancel open orders
- **Positions** — View open positions and realized PnL
- **Balances** — Per-exchange USDC balances
- **Exchange connection** — Connect Hyperliquid (API wallet) from the sidebar
- **Real-time updates** — SSE stream for orders, positions, and account changes

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy the example env and set your values:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_VOOI_API_URL` | API base URL (default: `https://perps-api.vooi.io`) |
| `NEXT_PUBLIC_VOOI_BETA_PASSWORD` | Beta access password — [contact VOOI](https://vooi.mintlify.app/quickstart#message-to-sign) to obtain |

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Production build

```bash
npm run build
npm start
```

## Production deployment

- Set `NEXT_PUBLIC_VOOI_API_URL` and `NEXT_PUBLIC_VOOI_BETA_PASSWORD` in your host (Vercel, Railway, etc.).
- The app is client-side authenticated; no server-side secrets are required beyond the beta password (which is public in the client by design for beta).

## API reference

- [VOOI Quickstart](https://vooi.mintlify.app/quickstart)
- [Docs index](https://perps-api.vooi.io/docs/llms.txt)

## License

MIT
