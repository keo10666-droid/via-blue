import { NextResponse } from "next/server";

export const revalidate = 86400;

export async function GET() {
  try {
    const response = await fetch("https://open.er-api.com/v6/latest/EUR", {
      next: { revalidate: 86400 },
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("Exchange-rate provider returned an error");
    const data = await response.json();
    if (data?.result !== "success") throw new Error("Exchange-rate provider returned an invalid result");
    const usd = Number(data?.rates?.USD);
    const gbp = Number(data?.rates?.GBP);
    const egp = Number(data?.rates?.EGP);
    if (!Number.isFinite(usd) || usd <= 0 || !Number.isFinite(gbp) || gbp <= 0 || !Number.isFinite(egp) || egp <= 0) {
      throw new Error("Exchange-rate response was invalid");
    }
    return NextResponse.json(
      { base: "EUR", rates: { EUR: 1, USD: usd, GBP: gbp, EGP: egp }, date: data.time_last_update_utc || data.date },
      { headers: { "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=172800" } },
    );
  } catch (error) {
    console.error("Exchange rates could not be refreshed:", error);
    return NextResponse.json({ error: "Exchange rates are temporarily unavailable." }, { status: 503 });
  }
}
