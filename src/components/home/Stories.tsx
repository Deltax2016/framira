"use client";

import { useRef } from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { storiesSection, stories } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";
import { SectionHead } from "@/components/ui";
import SmartVideo from "@/components/SmartVideo";

/**
 * Success stories — the deck effect: each next card slides over the
 * previous one while the covered card sinks back (scales down and dims),
 * so scrolling feels like flipping through a stack of case files.
 */
export default function Stories() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();

  useGsap(root, ({ el }) => {
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-story]"));
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const inner = card.querySelector<HTMLElement>("[data-story-inner]");
      const shade = card.querySelector<HTMLElement>("[data-story-shade]");
      gsap.to(inner, {
        scale: 0.93,
        yPercent: -2.5,
        ease: "none",
        scrollTrigger: {
          trigger: next,
          start: "top bottom",
          end: "top top+=140",
          scrub: 0.4,
        },
      });
      gsap.to(shade, {
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: next,
          start: "top 80%",
          end: "top top+=140",
          scrub: 0.4,
        },
      });
    });
  });

  return (
    <section
      ref={root}
      id="stories"
      className="grain relative scroll-mt-16 overflow-visible bg-cinema py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          code="00:02"
          kicker={storiesSection.kicker}
          title={storiesSection.title}
          sub={storiesSection.sub}
          dark
        />

        <div className="mt-16 flex flex-col gap-10">
          {stories.map((s, i) => (
            <div
              key={s.client}
              data-story
              className="sticky"
              style={{ top: `calc(84px + ${i * 14}px)` }}
            >
              <article
                data-story-inner
                className="relative overflow-hidden rounded-frame border border-line bg-bone shadow-lift will-change-transform"
                style={{ transformOrigin: "center top" }}
              >
                <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
                  {/* text side */}
                  <div className="flex flex-col justify-between gap-8">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-4">
                        <span className="kicker rounded-full bg-ink px-3 py-1.5 text-bone">
                          {String(i + 1).padStart(2, "0")} /{" "}
                          {String(stories.length).padStart(2, "0")}
                        </span>
                        <span
                          dir={dir}
                          className="rounded-full border border-ink/15 px-3.5 py-1.5 text-xs font-bold text-ink-2"
                        >
                          {t(s.tag)}
                        </span>
                      </div>
                      <h3 className="font-display text-start text-4xl font-black text-ink sm:text-5xl">
                        {s.client}
                      </h3>
                      <p
                        dir={dir}
                        className="max-w-xl text-start text-[1.02rem] leading-relaxed text-ink-2"
                      >
                        {t(s.desc)}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {s.metrics.map((m, j) => (
                        <div
                          key={j}
                          className="flex flex-col gap-1 rounded-card border border-ink/10 bg-cream px-5 py-4"
                        >
                          <span className="font-display text-4xl font-black text-ink" dir="ltr">
                            {m.value}
                          </span>
                          <span dir={dir} className="text-start text-[0.83rem] font-medium leading-snug text-ink-2">
                            {t(m.label)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* media side */}
                  <div className="flex items-center justify-center gap-4 lg:justify-end">
                    {s.videos.length > 0 ? (
                      s.videos.slice(0, 2).map((v, j) => (
                        <SmartVideo
                          key={v}
                          id={v}
                          className={`w-[46%] max-w-[210px] border-[4px] border-ink shadow-phone lg:w-[44%] ${
                            j === 1 ? "mt-10 hidden sm:block" : ""
                          }`}
                          rounded="rounded-[1.4rem]"
                        />
                      ))
                    ) : (
                      <div className="relative grid aspect-square w-full max-w-[300px] place-items-center">
                        <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(242,169,0,0.25),transparent)]" />
                        {s.avatar && (
                          <Image
                            src={s.avatar}
                            alt={s.client}
                            width={190}
                            height={190}
                            className="relative rounded-full border-4 border-ink/10 shadow-lift"
                          />
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* dimming overlay while covered */}
                <div
                  data-story-shade
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-cinema opacity-0"
                />
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
