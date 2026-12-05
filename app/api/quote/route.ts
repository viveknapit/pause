import { NextResponse } from "next/server";
import { getQuote } from "@/lib/quote-service";

/** Lightweight proxy: ZenQuotes does not send CORS headers for browsers. */
export async function GET(request: Request) {
  const seen = (new URL(request.url).searchParams.get("seen") ?? "")
    .split(",")
    .filter((id) => /^[a-z0-9]{1,16}$/i.test(id))
    .slice(0, 40);
  const quote = await getQuote(seen);
  return NextResponse.json(quote, { headers: { "Cache-Control": "no-store" } });
}
