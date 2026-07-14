import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { paymentsEnabled } from "@/lib/server/env";
import { findSessionByReference, isPaid } from "@/lib/server/thawani";
import { waLink, WHATSAPP } from "@/lib/content";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "تم الدفع — FRAMIRA",
  robots: { index: false },
};

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string; lang?: string }>;
}) {
  const { ref, lang } = await searchParams;
  const en = lang === "en";

  let paid = false;
  if (ref && paymentsEnabled()) {
    const session = await findSessionByReference(ref);
    paid = isPaid(session);
  }

  const dir = en ? "ltr" : "rtl";
  const heading = paid
    ? en
      ? "Payment received — welcome aboard!"
      : "تم الدفع بنجاح — أهلًا بك في الدورة!"
    : en
      ? "We're confirming your payment…"
      : "نتأكد الآن من عملية الدفع…";
  const body = paid
    ? en
      ? "Message us on WhatsApp with this reference and we'll open your course access right away."
      : "راسلنا على واتساب مع رقم العملية هذا وسنفعّل وصولك للدورة مباشرة."
    : en
      ? "If you completed the payment, message us on WhatsApp with this reference and we'll confirm it manually."
      : "إذا أتممت الدفع، راسلنا على واتساب مع رقم العملية وسنؤكدها لك يدويًا.";

  const waMsg = en
    ? `Hi Framira! I've paid for the course. Reference: ${ref ?? "-"}`
    : `مرحبا فراميرا! أتممت دفع الدورة. رقم العملية: ${ref ?? "-"}`;

  return (
    <>
      <Header />
      <main className="flex flex-1 items-center justify-center px-5 pb-20 pt-[140px]">
        <div className="flex w-full max-w-xl flex-col items-center gap-6 rounded-frame border border-line bg-paper p-10 text-center shadow-lift">
          <span
            className={`grid h-20 w-20 place-items-center rounded-full ${
              paid ? "bg-amber/20 text-amber-2" : "bg-cream-2 text-ink-3"
            }`}
          >
            <Icon name={paid ? "check" : "clock"} className="h-10 w-10" strokeWidth={2.5} />
          </span>
          <h1 dir={dir} className="font-display text-4xl font-black text-ink">
            {heading}
          </h1>
          <p dir={dir} className="text-ink-2">
            {body}
          </p>
          {ref && (
            <p className="kicker rounded-full bg-cream-2 px-4 py-2 text-ink-2" dir="ltr">
              {ref}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={ref ? waLink(waMsg) : WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-amber px-7 py-3.5 font-bold text-ink transition-all hover:-translate-y-0.5 hover:bg-amber-2"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              WhatsApp
            </a>
            <Link
              href="/course"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 font-semibold text-ink hover:border-ink"
            >
              {en ? "Back to the course" : "العودة للدورة"}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
