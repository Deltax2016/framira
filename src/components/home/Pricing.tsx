"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { pricingSection, priceGroups, pricingWa, waLink } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";
import { SectionHead } from "@/components/ui";
import Icon from "@/components/Icon";

export default function Pricing() {
  const root = useRef<HTMLElement>(null);
  const { t, dir, lang } = useLang();

  useGsap(root, ({ el }) => {
    gsap.fromTo(
      el.querySelectorAll("[data-group]"),
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 72%", once: true },
      }
    );
  });

  return (
    <section
      ref={root}
      id="pricing"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
    >
      <SectionHead
        code="00:04"
        kicker={pricingSection.kicker}
        title={pricingSection.title}
        sub={pricingSection.sub}
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {priceGroups.map((g, gi) => (
          <div
            key={gi}
            data-group
            className="flex flex-col gap-6 rounded-frame border border-line bg-paper p-7 shadow-soft sm:p-8"
          >
            <div className="flex items-center gap-3.5">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cream-2 text-ink">
                <Icon name={g.icon} className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h3 dir={dir} className="font-display text-start text-2xl font-extrabold leading-tight text-ink">
                {t(g.title)}
              </h3>
            </div>

            <ul className="flex flex-1 flex-col gap-3">
              {g.items.map((item, ii) => (
                <li
                  key={ii}
                  className={`relative flex items-center justify-between gap-4 rounded-card border p-5 transition-colors ${
                    item.featured
                      ? "border-amber bg-amber/10"
                      : "border-line bg-cream/60"
                  }`}
                >
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span dir={dir} className="text-start font-bold leading-snug text-ink">
                      {t(item.name)}
                    </span>
                    <span dir={dir} className="text-start text-xs font-medium text-ink-3">
                      {t(item.unit)}
                    </span>
                  </div>
                  <div className="flex shrink-0 flex-col items-end" dir="ltr">
                    <span className="font-display text-3xl font-black text-ink">
                      ${item.price}
                    </span>
                    {item.was && (
                      <span className="text-xs font-semibold text-ink-3">
                        <s>${item.was}</s>{" "}
                        <span className="text-amber-2">
                          −{Math.round((1 - item.price / item.was) * 100)}%
                        </span>
                      </span>
                    )}
                  </div>
                  {item.featured && (
                    <span className="kicker absolute -top-2.5 left-4 rounded-full bg-amber px-2.5 py-0.5 text-[0.62rem] text-ink">
                      {lang === "ar" ? "الأكثر طلبًا" : "Most popular"}
                    </span>
                  )}
                </li>
              ))}
            </ul>

            <a
              href={waLink(`${t(pricingWa)} ${t(g.title)}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 font-bold text-ink transition-all hover:border-ink hover:bg-ink hover:text-bone"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              {t(pricingSection.order)}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
