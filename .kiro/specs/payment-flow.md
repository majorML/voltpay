# Payment Flow Specification
# FrankenPay — Kiroween 2026 (Frankenstein Category)

## System Invariants

### Security
- NEVER expose API keys, private keys, or secrets in frontend code
- ALL payment amounts must be validated server-side before processing
- Stripe webhook signatures MUST be verified using the signing secret
- Crypto transaction hashes MUST be confirmed on-chain before marking as "paid"
- User sessions require authentication before accessing payment dashboard

### Payment Processing
- Every payment request generates a unique `payment_id` (UUID v4)
- A payment can be in exactly ONE state at a time: `pending` → `processing` → `confirmed` | `failed` | `expired`
- Fiat payments route through Stripe Checkout (server-side session creation)
- Crypto payments generate a chain-specific deposit address or payment request
- Payment expiry: 30 minutes for crypto, 24 hours for invoice links

### Multi-Chain Rules
- Supported chains: Ethereum (EVM), Base (EVM), Polygon (EVM), NEAR, Solana
- USDC is the canonical stablecoin across all chains (6 decimals on EVM/Solana, 6 on NEAR)
- Native tokens (ETH, NEAR, SOL) accepted at real-time oracle price
- All amounts internally stored in USD cents (integer) to avoid floating point errors

### Bank Withdrawal (Off-Ramp)
- Withdrawals to bank require KYC verification status
- Minimum withdrawal: $10.00
- Withdrawal states: `requested` → `processing` → `completed` | `failed`
- For hackathon demo: mock bank withdrawal with simulated 1-3 business day delay

### Data Integrity
- All transactions logged with: timestamp, chain, amount_usd, amount_native, tx_hash, status
- Dashboard totals computed from confirmed transactions only
- Invoice numbers are sequential per merchant (INV-0001, INV-0002, ...)

## State Machine

```
PAYMENT LIFECYCLE:
  created → pending → processing → confirmed
                                 → failed
                    → expired (timeout)

WITHDRAWAL LIFECYCLE:
  requested → processing → completed
                         → failed
```

## API Contract

```
POST /api/payments/create     → { payment_id, checkout_url, crypto_addresses }
POST /api/payments/webhook    → Stripe webhook handler
GET  /api/payments/:id        → Payment status + details
GET  /api/dashboard/summary   → { total_revenue, pending, by_chain, recent }
POST /api/withdrawals/create  → { withdrawal_id, estimated_arrival }
GET  /api/invoices             → List invoices
POST /api/invoices/create     → Create new invoice
```
