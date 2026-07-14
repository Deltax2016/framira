"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { course } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";
import SmartVideo from "@/components/SmartVideo";
import { Btn } from "@/components/ui";
import Icon from "@/components/Icon";

export default function CourseHero() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();
  const c = course.hero;

  useGsap(root, ({ el }) => {
    gsap.fromTo(
      el.querySelectorAll("[data-fade]"),
      { y: 26, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.09, ease: "power2.out", delay: 0.1 }
    );
    gsap.fromTo(
      el.querySelectorAll("[data-shot]"),
      { y: 80, opacity: 0, rotate: (i: number) => [10, -7][i] ?? 0 },
      {
        y: 0,
        opacity: 1,
        rotate: (i: number) => [4, -4][i] ?? 0,
        duration: 1,
        stagger: 0.14,
        ease: "power3.out",
        delay: 0.3,
      }
    );
    // scroll drift
    el.querySelectorAll<HTMLElement>("[data-shot]").forEach((s, i) => {
      gsap.to(s, {
        yPercent: i === 0 ? -10 : -18,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    });
  });

  return (
    <section ref={root} className="relative overflow-hidden pt-[72px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-120px] h-[520px] w-[700px] rounded-full bg-[radial-gradient(closest-side,rgba(242,169,0,0.18),transparent)]"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-6 lg:pb-28 lg:pt-16">
        <div className="relative z-10 flex flex-col items-start gap-6">
          <span
            data-fade
            dir={dir}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-paper/70 px-4 py-2 text-sm font-bold text-ink-2"
          >
            <Icon name="play" className="h-3.5 w-3.5 text-amber-2" />
            {t(c.kicker)}
          </span>

          <h1
            data-fade
            dir={dir}
            className="font-display text-start text-[2.4rem] font-black leading-[1.12] text-ink sm:text-6xl lg:text-7xl"
          >
            {t(c.h1a)}{" "}
            <span className="relative inline-block">
              <span className="relative z-10">{t(c.h1b)}</span>
              <span
                aria-hidden
                className="absolute inset-x-[-3%] bottom-[0.06em] z-0 h-[0.4em] -rotate-1 rounded-md bg-amber/85"
              />
            </span>
          </h1>

          <p
            data-fade
            dir={dir}
            className="max-w-xl text-start text-lg leading-relaxed text-ink-2 sm:text-xl"
          >
            {t(c.sub)}
          </p>

          <div data-fade className="mt-2 flex flex-wrap items-center gap-4">
            <Btn href="#enroll" size="lg">
              {t(c.ctaEnroll)}
              <span className="rounded-full bg-ink px-2.5 py-0.5 text-sm font-black text-amber" dir="ltr">
                ${course.pricing.price}
              </span>
            </Btn>
            <Btn href="#reel" variant="ghost" size="lg">
              <Icon name="play" className="h-4 w-4" />
              {t(c.ctaWatch)}
            </Btn>
          </div>

          <p data-fade className="flex items-center gap-2 text-sm font-semibold text-ink-3">
            <s dir="ltr">${course.pricing.was}</s>
            <span dir={dir} className="rounded-full bg-amber/20 px-2.5 py-0.5 text-amber-2">
              {t(course.pricing.save)}
            </span>
          </p>
        </div>

        {/* two tilted phones */}
        <div className="relative mx-auto flex w-full max-w-[440px] items-end justify-center">
          <div data-shot className="relative z-10 w-[58%] rotate-[4deg]">
            <div className="overflow-hidden rounded-[1.9rem] border-[5px] border-ink shadow-phone">
              <SmartVideo id="course-2" mode="ambient" rounded="rounded-[1.55rem]" showDuration={false} />
            </div>
            <span
              aria-hidden
              className="kicker absolute -left-5 top-10 rounded-full bg-ink px-3 py-1.5 text-bone shadow-lift"
            >
              CapCut
            </span>
          </div>
          <div data-shot className="relative -ms-10 mb-10 w-[46%] -rotate-[4deg]">
            <div className="overflow-hidden rounded-[1.7rem] border-[5px] border-ink shadow-phone">
              <SmartVideo id="course-5" mode="ambient" rounded="rounded-[1.35rem]" showDuration={false} />
            </div>
            <span
              aria-hidden
              className="kicker absolute -right-3 -top-3 rounded-full bg-amber px-3 py-1.5 text-ink shadow-lift"
            >
              0 → $
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
