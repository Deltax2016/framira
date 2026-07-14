"use client";

import { useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { course, waLink } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";
import { SectionHead } from "@/components/ui";
import Icon from "@/components/Icon";

/**
 * The seat "ticket": perforated cinema-ticket price card.
 * The card button only renders when Thawani credentials exist
 * (paymentsEnabled comes from the server).
 */
export default function PriceCard({ paymentsEnabled }: { paymentsEnabled: boolean }) {
  const root = useRef<HTMLElement>(null);
  const { t, dir, lang } = useLang();
  const c = course.pricing;
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState(false);

  useGsap(root, ({ el }) => {
    gsap.fromTo(
      el.querySelector("[data-ticket]"),
      { y: 60, opacity: 0, rotate: 1.5 },
      {
        y: 0, opacity: 1, rotate: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      }
    );
  });

  async function payByCard() {
    setPaying(true);
    setPayError(false);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang }),
      });
      const data = (await res.json()) as { url?: string };
      if (!res.ok || !data.url) throw new Error("no url");
      window.location.href = data.url;
    } catch {
      setPayError(true);
      setPaying(false);
    }
  }

  return (
    <section ref={root} id="enroll" className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHead code="08:00" kicker={c.kicker} title={c.title} />

        <div
          data-ticket
          className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-frame border border-line bg-paper shadow-lift"
        >
          <div className="grid lg:grid-cols-[1fr_auto_1.2fr]">
            {/* price stub */}
            <div className="grain relative flex flex-col items-center justify-center gap-4 bg-cinema px-8 py-12 text-center">
              <span className="kicker rounded-full border border-line-dark px-3.5 py-1.5 text-bone-2">
                FRAMIRA COURSE · SEAT
              </span>
              <div className="flex items-baseline gap-3" dir="ltr">
                <span className="font-display text-8xl font-black text-amber">
                  ${c.price}
                </span>
              </div>
              <p className="flex items-center gap-2.5 text-bone-2" dir="ltr">
                <s className="text-xl font-semibold">${c.was}</s>
                <span dir={dir} className="rounded-full bg-amber px-3 py-1 text-sm font-black text-ink">
                  {t(c.save)}
                </span>
              </p>
              {/* barcode flourish */}
              <div aria-hidden className="mt-4 flex h-10 items-stretch gap-[3px] opacity-50">
                {[2, 5, 3, 7, 2, 4, 6, 2, 5, 3, 2, 6, 4, 2, 7, 3, 5, 2].map((w, i) => (
                  <span key={i} className="bg-bone" style={{ width: `${w}px` }} />
                ))}
              </div>
            </div>

            {/* perforation */}
            <div aria-hidden className="relative hidden w-0 lg:block">
              <div className="absolute -start-px bottom-4 top-4 w-0 border-s-2 border-dashed border-line" />
              <span className="absolute -start-4 -top-4 h-8 w-8 rounded-full bg-cream" />
              <span className="absolute -bottom-4 -start-4 h-8 w-8 rounded-full bg-cream" />
            </div>

            {/* includes + actions */}
            <div className="flex flex-col gap-6 p-8 sm:p-10">
              <h3 dir={dir} className="font-display text-start text-2xl font-extrabold text-ink">
                {t(c.includesTitle)}
              </h3>
              <ul className="flex flex-col gap-3">
                {c.includes.map((inc, i) => (
                  <li key={i} dir={dir} className="flex items-start gap-3 text-start text-[0.98rem] text-ink-2">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-amber/20 text-amber-2">
                      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {t(inc)}
                  </li>
                ))}
              </ul>

              <div className="mt-2 flex flex-col gap-3">
                {paymentsEnabled && (
                  <button
                    type="button"
                    onClick={payByCard}
                    disabled={paying}
                    className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full bg-ink font-bold text-bone shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift disabled:opacity-60"
                  >
                    {paying ? (
                      <>
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-bone/30 border-t-bone" />
                        {t(c.redirecting)}
                      </>
                    ) : (
                      <>
                        <Icon name="arrowUpRight" className="h-5 w-5" />
                        {t(c.payCard)}
                        <span className="text-xs font-medium text-bone-2">
                          · {t(c.payCardNote)}
                        </span>
                      </>
                    )}
                  </button>
                )}
                <a
                  href={waLink(t(c.waMsg))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex h-14 items-center justify-center gap-2.5 rounded-full font-bold transition-all hover:-translate-y-0.5 ${
                    paymentsEnabled
                      ? "border border-ink/15 text-ink hover:border-ink"
                      : "bg-amber text-ink shadow-soft hover:bg-amber-2 hover:shadow-lift"
                  }`}
                >
                  <Icon name="whatsapp" className="h-5 w-5" />
                  {t(c.payWa)}
                </a>
                {payError && (
                  <p dir={dir} role="alert" className="text-center text-sm font-semibold text-red-600">
                    {t(c.payFail)}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
