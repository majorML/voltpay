import { NextRequest, NextResponse } from "next/server";
import { createWithdrawal, listWithdrawals } from "@/lib/payments/engine";

export async function GET() {
  const withdrawals = listWithdrawals();
  return NextResponse.json({ withdrawals });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { amount_cents, bank_name, bank_last4 } = body;

    if (!amount_cents || amount_cents < 1000) {
      return NextResponse.json(
        { error: "Minimum withdrawal is $10.00 (1000 cents)" },
        { status: 400 }
      );
    }

    const withdrawal = createWithdrawal(
      Math.round(amount_cents),
      bank_name || "Demo Bank",
      bank_last4 || "4242"
    );

    return NextResponse.json({ withdrawal });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
