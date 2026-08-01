"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { storiesSection, stories } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";
import { useNarrow } from "@/lib/use-narrow";
import { media } from "@/lib/media";
import { SectionHead } from "@/components/ui";
import SmartVideo from "@/components/SmartVideo";
import Icon from "@/components/Icon";

/**
 * Success stories — the deck effect: each next card slides over the
 * previous one while the covered card sinks back (scales down and dims),
 * so scrolling feels like flipping through a stack of case files.
 */
export default function Stories() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();
  const narrow = useNarrow();

  useGsap(root, ({ el }) => {
    // phones can't hold a card in a sticky stack — it would be taller than
    // the viewport and its bottom unreachable, so the deck is desktop-only
    if (narrow) return;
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
  }, [narrow]);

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
              key={s.client.en}
              data-story
              className="sm:sticky"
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
                      <h3
                        dir={dir}
                        className="font-display text-start text-4xl font-black text-ink sm:text-5xl"
                      >
                        {t(s.client)}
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
                      narrow ? (
                        <VideoDeck videos={s.videos.slice(0, 2)} />
                      ) : (
                        s.videos.slice(0, 2).map((v, j) => (
                          <SmartVideo
                            key={v}
                            id={v}
                            className={`w-[46%] max-w-[210px] border-[4px] border-ink shadow-phone lg:w-[44%] ${
                              j === 1 ? "mt-10" : ""
                            }`}
                            rounded="rounded-[1.4rem]"
                          />
                        ))
                      )
                    ) : (
                      <div className="relative grid aspect-square w-full max-w-[300px] place-items-center">
                        <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(242,169,0,0.25),transparent)]" />
                        {s.avatar && (
                          <Image
                            src={s.avatar}
                            alt={t(s.client)}
                            width={190}
                            height={190}
                            className="relative rounded-full border-4 border-ink/10 shadow-lift"
                          />
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* dimming overlay while covered — kept below the deck */}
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

/** each clip's width as a share of the deck, leaving room for the tilt */
const CARD_W = 0.62;

/**
 * Narrow screens have no room for two phones side by side, so the pair
 * becomes a deck: the second clip sits tilted behind the first, and tapping
 * it swaps the two — the front one falls back as the other slides forward.
 */
function VideoDeck({ videos }: { videos: string[] }) {
  const { t } = useLang();
  const [front, setFront] = useState(0);

  if (videos.length < 2) {
    return (
      <SmartVideo
        id={videos[0]}
        className="w-[62%] max-w-[210px] border-[4px] border-ink shadow-phone"
        rounded="rounded-[1.4rem]"
      />
    );
  }

  // Each clip keeps its own shape — a fixed 9:16 frame cropped the square and
  // landscape ones. Cards are 62% of the deck's width, so the deck hugs the
  // tallest of the pair (plus room for the tilted one behind) instead of
  // leaving a column of dead space under a square clip.
  const ratioOf = (v: string) => {
    const e = media(v);
    return e ? e.width / e.height : 9 / 16;
  };
  const tallest = Math.min(...videos.map(ratioOf));

  return (
    <div
      className="relative w-full max-w-[300px] select-none"
      style={{ aspectRatio: tallest / (CARD_W * 1.06) }}
    >
      {videos.map((v, j) => {
        const isFront = j === front;
        const ratio = ratioOf(v);
        return (
          <div
            key={v}
            className="absolute top-1/2 transition-[transform,opacity] duration-[600ms] ease-[cubic-bezier(0.32,0.72,0.24,1)]"
            style={{
              left: "50%",
              width: `${CARD_W * 100}%`,
              aspectRatio: ratio,
              zIndex: isFront ? 20 : 10,
              opacity: isFront ? 1 : 0.78,
              // the back clip stays inside the card — the article clips overflow
              transform: isFront
                ? "translate(-50%, -50%) scale(1) rotate(0deg)"
                : "translate(-22%, -54%) scale(0.82) rotate(6deg)",
            }}
          >
            <SmartVideo
              id={v}
              className="h-full w-full border-[4px] border-ink shadow-phone"
              rounded="rounded-[1.4rem]"
              showDuration={isFront}
            />

            {/* the back clip is a single tap target — its own controls stay out of reach */}
            {!isFront && (
              <button
                type="button"
                onClick={() => setFront(j)}
                aria-label={t({ ar: "شغّل هذا المقطع", en: "Bring this clip forward" })}
                className="absolute inset-0 z-10 grid place-items-center rounded-[1.4rem] bg-cinema/35 transition-colors hover:bg-cinema/20"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-cream/90 text-ink shadow-lift">
                  <Icon name="chevronRight" className="h-5 w-5" />
                </span>
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
