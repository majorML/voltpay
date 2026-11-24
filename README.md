# FrankenPay — Unified Web2 + Web3 B2B Payments

Built for **Kiroween 2026** (Frankenstein Category).

Stitches together **Stripe (Fiat/Card/ACH)** with **Ethereum, Base, Polygon, NEAR, and Solana** into one unified B2B checkout, revenue dashboard, and direct-to-bank off-ramp.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Kiro Architecture (`/.kiro`)
- **Specs:** `.kiro/specs/payment-flow.md` (payment & withdrawal state machines, integer-cent invariants)
- **Steering:** `.kiro/steering/design-system.md` (Stripe-grade dark theme + `motion/react` GPU animation rules)
- **Hooks:** `.kiro/hooks/pre-commit.md` & `post-build.md` (secret scanning, route & accessibility smoke checks)
- **MCP:** `.kiro/mcp.json` (Playwright MCP for E2E verification)
