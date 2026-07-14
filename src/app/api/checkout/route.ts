import { NextResponse } from "next/server";
import { paymentsEnabled, thawaniConfig, siteUrl } from "@/lib/server/env";

export const runtime = "nodejs";

/**
 * Creates a Thawani checkout session and returns the hosted payment URL.
 * Returns 503 while Thawani credentials are absent — the UI hides the card
 * button in that case, so this is just a backstop.
 *
 * Thawani does not substitute placeholders in success_url, so we mint our
 * own client_reference_id up front and verify by it after redirect.
 */
export async function POST(req: Request) {
  if (!paymentsEnabled()) {
    return NextResponse.json({ error: "payments_disabled" }, { status: 503 });
  }

  let lang = "ar";
  try {
    const body = (await req.json()) as { lang?: string };
    if (body.lang === "en") lang = "en";
  } catch {
    /* empty body is fine */
  }

  const cfg = thawaniConfig();
  const base = siteUrl();
  const reference = `framira-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const res = await fetch(`${cfg.apiBase}/checkout/session`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "thawani-api-key": cfg.secretKey,
    },
    body: JSON.stringify({
      client_reference_id: reference,
      mode: "payment",
      products: [
        {
          name: "FRAMIRA - Phone Editing Course",
          quantity: 1,
          unit_amount: cfg.priceBaisa,
        },
      ],
      success_url: `${base}/course/success?ref=${reference}&lang=${lang}`,
      cancel_url: `${base}/course#enroll`,
      metadata: { source: "framira-site", lang },
    }),
    cache: "no-store",
  });

  const data = (await res.json().catch(() => null)) as {
    success?: boolean;
    data?: { session_id?: string };
  } | null;

  const sessionId = data?.data?.session_id;
  if (!res.ok || !data?.success || !sessionId) {
    return NextResponse.json({ error: "session_failed" }, { status: 502 });
  }

  const url = `${cfg.payBase}/${sessionId}?key=${cfg.publishableKey}`;
  return NextResponse.json({ url, sessionId, reference });
}
