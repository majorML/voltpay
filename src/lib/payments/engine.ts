/**
 * VoltPay — Mock Payment Engine
 * In-memory store for hackathon demo. Replace with DB in production.
 */

import { v4 as uuidv4 } from "uuid";
import {
  Payment,
  Invoice,
  Withdrawal,
  VendorPayout,
  VendorPayoutRail,
  DashboardSummary,
  PaymentStatus,
} from "./types";
import { ChainId } from "../chains/config";

// ── In-Memory Store ─────────────────────────────────────────

const payments: Map<string, Payment> = new Map();
const invoices: Map<string, Invoice> = new Map();
const withdrawals: Map<string, Withdrawal> = new Map();
const payouts: Map<string, VendorPayout> = new Map();
let invoiceCounter = 0;
let payoutCounter = 0;

// Seed some demo data
function seedDemoData() {
  if (payments.size > 0) return;

  const demoPayments: Partial<Payment>[] = [
    { amount_cents: 25000, chain: "stripe", status: "confirmed", description: "Website redesign deposit" },
    { amount_cents: 150000, chain: "ethereum", status: "confirmed", description: "Smart contract audit", tx_hash: "0xabc...123", crypto_amount: "0.045" },
    { amount_cents: 7500, chain: "solana", status: "confirmed", description: "Logo design", tx_hash: "5xYz...89", crypto_amount: "0.35" },
    { amount_cents: 50000, chain: "base", status: "confirmed", description: "API integration", tx_hash: "0xdef...456", crypto_amount: "0.015" },
    { amount_cents: 12000, chain: "near", status: "confirmed", description: "Consulting call", tx_hash: "Hx8f...Kp", crypto_amount: "5.2" },
    { amount_cents: 35000, chain: "polygon", status: "confirmed", description: "Mobile app prototype", tx_hash: "0xghi...789", crypto_amount: "0.011" },
    { amount_cents: 8000, chain: "stripe", status: "pending", description: "Support retainer" },
    { amount_cents: 20000, chain: "solana", status: "processing", description: "NFT marketplace fee", crypto_amount: "0.95" },
  ];

  const now = new Date();
  demoPayments.forEach((p, i) => {
    const id = uuidv4();
    const created = new Date(now.getTime() - (i + 1) * 86400000 * Math.random() * 7);
    payments.set(id, {
      id,
      merchant_id: "demo-merchant",
      amount_cents: p.amount_cents!,
      description: p.description || "",
      status: (p.status as PaymentStatus) || "confirmed",
      chain: p.chain as ChainId || null,
      tx_hash: p.tx_hash || null,
      payer_address: null,
      crypto_amount: p.crypto_amount || null,
      stripe_session_id: p.chain === "stripe" ? `cs_demo_${id.slice(0, 8)}` : null,
      invoice_id: null,
      created_at: created.toISOString(),
      updated_at: created.toISOString(),
      expires_at: new Date(created.getTime() + 1800000).toISOString(),
    });
  });

  if (payouts.size === 0) {
    const demoPayouts: Array<{
      vendor_name: string;
      vendor_email: string;
      rail: VendorPayoutRail;
      destination: string;
      amount_cents: number;
      memo: string;
      status: "settled" | "processing";
      daysAgo: number;
    }> = [
      {
        vendor_name: "Cloudflare Enterprise",
        vendor_email: "billing@cloudflare.example",
        rail: "ach",
        destination: "Silicon Valley Bank •••• 4410",
        amount_cents: 18500,
        memo: "Edge CDN & WAF Q4",
        status: "settled",
        daysAgo: 2,
      },
      {
        vendor_name: "Halborn Security Labs",
        vendor_email: "ap@halborn.example",
        rail: "base",
        destination: "0x84B1...92E4",
        amount_cents: 45000,
        memo: "Smart contract retainer",
        status: "settled",
        daysAgo: 1,
      },
    ];
    demoPayouts.forEach((d) => {
      payoutCounter++;
      const id = uuidv4();
      const created = new Date(now.getTime() - d.daysAgo * 86400000);
      payouts.set(id, {
        id,
        merchant_id: "demo-merchant",
        vendor_name: d.vendor_name,
        vendor_email: d.vendor_email,
        rail: d.rail,
        destination: d.destination,
        amount_cents: d.amount_cents,
        memo: d.memo,
        status: d.status,
        reference: `PAY-${String(payoutCounter).padStart(4, "0")}`,
        created_at: created.toISOString(),
        settled_at: d.status === "settled" ? created.toISOString() : null,
      });
    });
  }
}

// ── Payment Operations ──────────────────────────────────────

export function createPayment(
  amount_cents: number,
  description: string,
  merchant_id: string = "demo-merchant"
): Payment {
  const id = uuidv4();
  const now = new Date();
  const payment: Payment = {
    id,
    merchant_id,
    amount_cents,
    description,
    status: "created",
    chain: null,
    tx_hash: null,
    payer_address: null,
    crypto_amount: null,
    stripe_session_id: null,
    invoice_id: null,
    created_at: now.toISOString(),
    updated_at: now.toISOString(),
    expires_at: new Date(now.getTime() + 1800000).toISOString(), // 30 min
  };
  payments.set(id, payment);
  return payment;
}

export function getPayment(id: string): Payment | undefined {
  seedDemoData();
  return payments.get(id);
}

export function updatePaymentStatus(
  id: string,
  status: PaymentStatus,
  updates: Partial<Payment> = {}
): Payment | undefined {
  const payment = payments.get(id);
  if (!payment) return undefined;
  Object.assign(payment, {
    ...updates,
    status,
    updated_at: new Date().toISOString(),
  });
  return payment;
}

export function listPayments(merchant_id: string = "demo-merchant"): Payment[] {
  seedDemoData();
  return Array.from(payments.values())
    .filter((p) => p.merchant_id === merchant_id)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

// ── Invoice Operations ──────────────────────────────────────

export function createInvoice(
  client_name: string,
  client_email: string,
  items: { description: string; quantity: number; unit_price_cents: number }[],
  merchant_id: string = "demo-merchant"
): Invoice {
  invoiceCounter++;
  const id = uuidv4();
  const invNumber = `INV-${String(invoiceCounter).padStart(4, "0")}`;
  const total_cents = items.reduce((sum, item) => sum + item.quantity * item.unit_price_cents, 0);
  const linkedPayment = createPayment(
    total_cents,
    `${invNumber} — ${client_name}`,
    merchant_id
  );
  linkedPayment.invoice_id = id;

  const invoice: Invoice = {
    id,
    number: invNumber,
    merchant_id,
    client_name,
    client_email,
    items,
    total_cents,
    status: "sent",
    payment_id: linkedPayment.id,
    created_at: new Date().toISOString(),
    due_date: new Date(Date.now() + 30 * 86400000).toISOString(),
  };
  invoices.set(id, invoice);
  return invoice;
}

export function listInvoices(merchant_id: string = "demo-merchant"): Invoice[] {
  return Array.from(invoices.values())
    .filter((i) => i.merchant_id === merchant_id)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

// ── Withdrawal Operations ───────────────────────────────────

export function createWithdrawal(
  amount_cents: number,
  bank_name: string,
  bank_last4: string,
  merchant_id: string = "demo-merchant"
): Withdrawal {
  const id = uuidv4();
  const now = new Date();
  const withdrawal: Withdrawal = {
    id,
    merchant_id,
    amount_cents,
    status: "requested",
    bank_name,
    bank_last4,
    estimated_arrival: new Date(now.getTime() + 3 * 86400000).toISOString(),
    created_at: now.toISOString(),
    completed_at: null,
  };
  withdrawals.set(id, withdrawal);
  return withdrawal;
}

export function listWithdrawals(merchant_id: string = "demo-merchant"): Withdrawal[] {
  return Array.from(withdrawals.values())
    .filter((w) => w.merchant_id === merchant_id)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

// ── Vendor Payout Operations ────────────────────────────────

export function createVendorPayout(input: {
  vendor_name: string;
  vendor_email?: string;
  rail: VendorPayoutRail;
  destination: string;
  amount_cents: number;
  memo?: string;
  merchant_id?: string;
}): VendorPayout {
  seedDemoData();
  payoutCounter++;
  const id = uuidv4();
  const now = new Date().toISOString();
  const isInstantRail = input.rail !== "ach" && input.rail !== "wire";
  const payout: VendorPayout = {
    id,
    merchant_id: input.merchant_id || "demo-merchant",
    vendor_name: input.vendor_name,
    vendor_email: input.vendor_email || "",
    rail: input.rail,
    destination: input.destination,
    amount_cents: input.amount_cents,
    memo: input.memo || "Supplier payout",
    status: isInstantRail ? "settled" : "processing",
    reference: `PAY-${String(payoutCounter).padStart(4, "0")}`,
    created_at: now,
    settled_at: isInstantRail ? now : null,
  };
  payouts.set(id, payout);
  return payout;
}

export function listVendorPayouts(merchant_id: string = "demo-merchant"): VendorPayout[] {
  seedDemoData();
  return Array.from(payouts.values())
    .filter((p) => p.merchant_id === merchant_id)
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
}

// ── Dashboard Summary ───────────────────────────────────────

export function getDashboardSummary(merchant_id: string = "demo-merchant"): DashboardSummary {
  seedDemoData();
  const allPayments = listPayments(merchant_id);
  const confirmed = allPayments.filter((p) => p.status === "confirmed");
  const pending = allPayments.filter((p) => p.status === "pending" || p.status === "processing");

  const total_revenue_cents = confirmed.reduce((sum, p) => sum + p.amount_cents, 0);
  const pending_cents = pending.reduce((sum, p) => sum + p.amount_cents, 0);
  const withdrawn_cents = Array.from(withdrawals.values())
    .filter((w) => w.merchant_id === merchant_id && w.status === "completed")
    .reduce((sum, w) => sum + w.amount_cents, 0);
  const paid_out_cents = Array.from(payouts.values())
    .filter((p) => p.merchant_id === merchant_id && (p.status === "settled" || p.status === "processing"))
    .reduce((sum, p) => sum + p.amount_cents, 0);

  const by_chain: DashboardSummary["by_chain"] = {} as any;
  for (const p of confirmed) {
    const chain = p.chain || "stripe";
    if (!by_chain[chain]) by_chain[chain] = { count: 0, amount_cents: 0 };
    by_chain[chain].count++;
    by_chain[chain].amount_cents += p.amount_cents;
  }

  return {
    total_revenue_cents,
    pending_cents,
    available_balance_cents: Math.max(0, total_revenue_cents - withdrawn_cents - paid_out_cents),
    total_transactions: allPayments.length,
    by_chain,
    recent_payments: allPayments.slice(0, 10),
  };
}
