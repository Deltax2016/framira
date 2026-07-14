"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { servicesSection, services, whyUs } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";
import { SectionHead } from "@/components/ui";
import Icon from "@/components/Icon";

export default function Services() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();

  useGsap(root, ({ el }) => {
    gsap.fromTo(
      el.querySelectorAll("[data-card]"),
      { y: 26, opacity: 0, scale: 0.97 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.45,
        ease: "power2.out",
        stagger: { each: 0.06, grid: "auto", from: "start" },
        scrollTrigger: { trigger: el, start: "top 74%", once: true },
      }
    );
    gsap.fromTo(
      el.querySelectorAll("[data-why]"),
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.4,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el.querySelector("[data-why-row]"),
          start: "top 85%",
          once: true,
        },
      }
    );
  });

  return (
    <section
      ref={root}
      id="services"
      className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
    >
      <SectionHead
        code="00:01"
        kicker={servicesSection.kicker}
        title={servicesSection.title}
        sub={servicesSection.sub}
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <article
            key={i}
            data-card
            className="group relative flex flex-col gap-4 overflow-hidden rounded-card border border-line bg-paper p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-cream-2 text-ink transition-colors duration-300 group-hover:bg-amber">
              <Icon name={s.icon} className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <h3 dir={dir} className="font-display text-start text-2xl font-extrabold text-ink">
              {t(s.title)}
            </h3>
            <p dir={dir} className="text-start text-[0.98rem] leading-relaxed text-ink-2">
              {t(s.desc)}
            </p>
            <span
              aria-hidden
              className="kicker pointer-events-none absolute right-5 top-5 text-ink/10 transition-colors duration-300 group-hover:text-amber-2/60"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          </article>
        ))}
      </div>

      {/* differentiators */}
      <div
        data-why-row
        className="mt-6 grid gap-4 rounded-frame border border-line bg-cream-2/70 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4"
      >
        {whyUs.map((w, i) => (
          <div key={i} data-why className="flex items-start gap-3.5">
            <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper text-amber-2 shadow-soft">
              <Icon name={w.icon} className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <div className="flex flex-col gap-0.5">
              <h3 dir={dir} className="text-start font-bold text-ink">
                {t(w.title)}
              </h3>
              <p dir={dir} className="text-start text-sm leading-relaxed text-ink-2">
                {t(w.desc)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
