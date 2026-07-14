"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { course } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";
import { Btn } from "@/components/ui";
import Icon from "@/components/Icon";

export default function FinalCta() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();

  useGsap(root, ({ el }) => {
    gsap.fromTo(
      el.querySelectorAll("[data-fade]"),
      { y: 24, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.55, stagger: 0.09, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 78%", once: true },
      }
    );
  });

  return (
    <section ref={root} className="px-3 pb-20 sm:px-5">
      <div className="grain relative mx-auto flex max-w-7xl flex-col items-center gap-6 overflow-hidden rounded-[2.5rem] bg-cinema px-7 py-16 text-center sm:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(242,169,0,0.22),transparent)]"
        />
        <h2 data-fade dir={dir} className="font-display relative z-10 max-w-3xl text-5xl font-black text-bone sm:text-6xl">
          {t(course.finalCta.title)}
        </h2>
        <p data-fade dir={dir} className="relative z-10 max-w-xl text-lg text-bone-2">
          {t(course.finalCta.sub)}
        </p>
        <div data-fade className="relative z-10 mt-2">
          <Btn href="#enroll" variant="amber-dark" size="lg">
            {t(course.hero.ctaEnroll)}
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-sm font-black text-amber" dir="ltr">
              ${course.pricing.price}
            </span>
            <Icon name="arrowUpRight" className="h-5 w-5" />
          </Btn>
        </div>
      </div>
    </section>
  );
}
