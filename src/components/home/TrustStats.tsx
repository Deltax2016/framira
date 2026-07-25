"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { trustedBy, stats } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";

export function TrustMarquee() {
  const { t } = useLang();
  const row = [...trustedBy.names, ...trustedBy.names];
  return (
    <section aria-label="Clients" className="border-y border-line bg-cream-2/60 py-6">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-5 sm:px-8">
        <span className="kicker hidden shrink-0 text-ink-3 sm:block">
          {t(trustedBy.label)}
        </span>
        <div className="marquee relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track flex w-max animate-marquee items-center gap-12 pe-12">
            {row.map((name, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-display text-xl font-bold text-ink-2/70"
              >
                {t(name)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stats() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();

  useGsap(root, ({ el }) => {
    const nums = el.querySelectorAll<HTMLElement>("[data-count]");
    nums.forEach((n) => {
      const target = Number(n.dataset.count);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: n, start: "top 85%", once: true },
        onUpdate() {
          n.textContent = String(Math.round(obj.v));
        },
      });
    });
    gsap.fromTo(
      el.querySelectorAll("[data-stat]"),
      { y: 24, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 82%", once: true },
      }
    );
  });

  return (
    <section ref={root} aria-label="Stats" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={i}
            data-stat
            className="flex flex-col items-center gap-1 rounded-card border border-line bg-paper px-4 py-8 text-center shadow-soft"
          >
            <dd className="font-display text-5xl font-black text-ink sm:text-6xl" dir="ltr">
              <span data-count={s.value}>0</span>
              <span className="text-amber-2">{s.suffix}</span>
            </dd>
            <dt dir={dir} className="text-sm font-medium text-ink-2">
              {t(s.label)}
            </dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
