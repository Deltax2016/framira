"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { coursePromo, course } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";
import { Kicker, Btn } from "@/components/ui";
import SmartVideo from "@/components/SmartVideo";
import Icon from "@/components/Icon";

export default function CoursePromo() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();

  useGsap(root, ({ el }) => {
    gsap.fromTo(
      el.querySelectorAll("[data-fade]"),
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.09,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      }
    );
    gsap.fromTo(
      el.querySelector("[data-promo-phone]"),
      { y: 70, rotate: 8, opacity: 0 },
      {
        y: 0,
        rotate: 3,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 65%", once: true },
      }
    );
    gsap.to(el.querySelector("[data-promo-phone]"), {
      y: -22,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.7 },
    });
  });

  return (
    <section ref={root} className="px-3 pb-16 sm:px-5 sm:pb-24">
      <div className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-cinema">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 -top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(closest-side,rgba(242,169,0,0.22),transparent)]"
        />
        <div className="relative z-10 grid items-center gap-10 px-7 py-14 sm:px-12 sm:py-16 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col items-start gap-6">
            <span data-fade>
              <Kicker code="00:05" label={coursePromo.kicker} dark />
            </span>
            <h2
              data-fade
              dir={dir}
              className="font-display text-start text-4xl font-black leading-[1.08] text-bone sm:text-6xl"
            >
              {t(coursePromo.title)}
            </h2>
            <p data-fade dir={dir} className="max-w-xl text-start text-lg text-bone-2">
              {t(coursePromo.sub)}
            </p>
            <div data-fade className="flex flex-wrap gap-2.5">
              {coursePromo.chips.map((c, i) => (
                <span
                  key={i}
                  dir={dir}
                  className="rounded-full border border-line-dark px-4 py-1.5 text-sm font-semibold text-bone"
                >
                  {t(c)}
                </span>
              ))}
            </div>
            <div data-fade className="mt-2 flex flex-wrap items-center gap-5">
              <Btn href="/course" variant="amber-dark" size="lg">
                {t(coursePromo.cta)}
                <Icon name="arrowUpRight" className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Btn>
              <span className="flex items-baseline gap-2.5" dir="ltr">
                <span className="font-display text-5xl font-black text-amber">
                  ${course.pricing.price}
                </span>
                <s className="text-lg font-semibold text-bone-2">
                  ${course.pricing.was}
                </s>
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[300px]">
            <div
              data-promo-phone
              className="overflow-hidden rounded-[1.9rem] border-[5px] border-bone/15 shadow-phone"
            >
              <SmartVideo id="course-1" mode="ambient" rounded="rounded-[1.55rem]" showDuration={false} />
            </div>
            <span
              aria-hidden
              className="kicker absolute -left-6 top-8 rounded-full bg-amber px-3.5 py-1.5 text-ink shadow-lift"
            >
              CapCut
            </span>
            <span
              aria-hidden
              className="kicker absolute -right-4 bottom-16 rounded-full bg-bone px-3.5 py-1.5 text-ink shadow-lift"
            >
              −40%
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
