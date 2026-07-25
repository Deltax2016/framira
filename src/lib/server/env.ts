import "server-only";
import { EMAIL } from "@/lib/content";

export function paymentsEnabled(): boolean {
  return Boolean(
    process.env.THAWANI_SECRET_KEY && process.env.THAWANI_PUBLISHABLE_KEY
  );
}

export function thawaniConfig() {
  const mode = process.env.THAWANI_MODE === "production" ? "production" : "uat";
  const host =
    mode === "production"
      ? "https://checkout.thawani.om"
      : "https://uatcheckout.thawani.om";
  return {
    mode,
    apiBase: `${host}/api/v1`,
    payBase: `${host}/pay`,
    secretKey: process.env.THAWANI_SECRET_KEY ?? "",
    publishableKey: process.env.THAWANI_PUBLISHABLE_KEY ?? "",
    // price is charged in baisa (OMR × 1000); ~$59 ≈ 22.700 OMR
    priceBaisa: Number(process.env.COURSE_PRICE_BAISA ?? 22700),
  };
}

export function resendConfig() {
  return {
    apiKey: process.env.RESEND_API_KEY ?? "",
    from: process.env.RESEND_FROM ?? "FRAMIRA <onboarding@resend.dev>",
    // Requests always land in the Framira inbox — not overridable by env.
    notifyTo: EMAIL,
  };
}

export function siteUrl(): string {
  return (
    process.env.SITE_URL ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000"
  );
}
