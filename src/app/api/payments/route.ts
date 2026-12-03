import { NextRequest, NextResponse } from "next/server";
import { createPayment, listPayments } from "@/lib/payments/engine";

export async function GET() {
  const payments = listPayments();
  return NextResponse.json({ payments });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount_cents, description } = body;

    if (!amount_cents || typeof amount_cents !== "number" || amount_cents < 100) {
      return NextResponse.json(
        { error: "amount_cents must be an integer >= 100 (i.e. $1.00)" },
        { status: 400 }
      );
    }

    const payment = createPayment(
      Math.round(amount_cents), // ensure integer
      description || "Payment"
    );

    return NextResponse.json({
      payment_id: payment.id,
      checkout_url: `/pay/${payment.id}?a=${payment.amount_cents}&d=${encodeURIComponent(payment.description)}`,
      status: payment.status,
    });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
