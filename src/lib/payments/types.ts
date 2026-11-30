/**
 * VoltPay — Payment Types & State Machine
 * All amounts stored in USD cents (integer) to avoid float errors
 */

import { ChainId } from "../chains/config";

export type PaymentStatus = "created" | "pending" | "processing" | "confirmed" | "failed" | "expired";
export type WithdrawalStatus = "requested" | "processing" | "completed" | "failed";
export type VendorPayoutRail = "ach" | "wire" | "ethereum" | "base" | "polygon" | "solana" | "near";
export type VendorPayoutStatus = "scheduled" | "processing" | "settled" | "failed";

export interface Payment {
  id: string;                    // UUID v4
  merchant_id: string;
  amount_cents: number;          // USD cents (integer)
  description: string;
  status: PaymentStatus;
  chain: ChainId | null;         // null until payer selects
  tx_hash: string | null;
  payer_address: string | null;
  crypto_amount: string | null;  // native token amount as string (BigInt safe)
  stripe_session_id: string | null;
  invoice_id: string | null;
  created_at: string;            // ISO 8601
  updated_at: string;
  expires_at: string;            // 30 min for crypto, 24h for invoice
}

export interface Invoice {
  id: string;
  number: string;               // INV-0001
  merchant_id: string;
  client_name: string;
  client_email: string;
  items: InvoiceItem[];
  total_cents: number;
  status: "draft" | "sent" | "paid" | "overdue" | "cancelled";
  payment_id: string | null;
  created_at: string;
  due_date: string;
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unit_price_cents: number;
}

export interface Withdrawal {
  id: string;
  merchant_id: string;
  amount_cents: number;
  status: WithdrawalStatus;
  bank_name: string;
  bank_last4: string;           // Last 4 digits of account
  estimated_arrival: string;     // ISO date
  created_at: string;
  completed_at: string | null;
}

export interface VendorPayout {
  id: string;
  merchant_id: string;
  vendor_name: string;
  vendor_email: string;
  rail: VendorPayoutRail;
  destination: string;           // Masked bank acct or wallet address
  amount_cents: number;          // USD cents (integer)
  memo: string;
  status: VendorPayoutStatus;
  reference: string;
  created_at: string;
  settled_at: string | null;
}

export interface DashboardSummary {
  total_revenue_cents: number;
  pending_cents: number;
  available_balance_cents: number;
  total_transactions: number;
  by_chain: Record<ChainId, { count: number; amount_cents: number }>;
  recent_payments: Payment[];
}

// ── Helpers ─────────────────────────────────────────────────

export function formatUSD(cents: number): string {
  const dollars = cents / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(dollars);
}

export function statusColor(status: PaymentStatus | WithdrawalStatus | VendorPayoutStatus): string {
  switch (status) {
    case "confirmed":
    case "completed":
    case "settled":
      return "bg-success/20 text-success";
    case "pending":
    case "processing":
    case "requested":
    case "scheduled":
      return "bg-warning/20 text-warning";
    case "failed":
    case "expired":
      return "bg-error/20 text-error";
    default:
      return "bg-border text-text-secondary";
  }
}
