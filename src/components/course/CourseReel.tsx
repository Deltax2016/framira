"use client";

import {
  useCallback,
  useRef,
  useState,
  type PointerEvent,
  type MouseEvent,
} from "react";
import { useLang } from "@/lib/i18n";
import { useNarrow } from "@/lib/use-narrow";
import { course } from "@/lib/content";
import { SectionHead } from "@/components/ui";
import SmartVideo from "@/components/SmartVideo";
import Icon from "@/components/Icon";

/**
 * Coverflow of course excerpts: active phone front and center, the rest
 * recede up and back in perspective. Fully draggable — cards track the
 * pointer while swiping and snap on release.
 */
export default function CourseReel() {
  const { t } = useLang();
  const videos = course.reel.videos;
  const [active, setActive] = useState(Math.floor(videos.length / 2));
  const narrow = useNarrow();
  const [drag, setDrag] = useState(0);
  const dragFrom = useRef<number | null>(null);
  const moved = useRef(false);
  const deck = useRef<HTMLDivElement>(null);
  /** px between two cards, measured when a drag starts */
  const travel = useRef(210);

  const go = useCallback(
    (d: number) =>
      setActive((a) => Math.min(videos.length - 1, Math.max(0, a + d))),
    [videos.length]
  );

  const shift = narrow ? 84 : 72;

  /** how far the deck travels between two cards, in px.
      offsetWidth, not the bounding rect — the cards carry a 3D scale. */
  const slotTravel = () => {
    const card = deck.current?.firstElementChild as HTMLElement | null;
    return Math.max(120, ((card?.offsetWidth ?? 290) * shift) / 100);
  };

  const onPointerDown = (e: PointerEvent) => {
    dragFrom.current = e.clientX;
    travel.current = slotTravel();
    moved.current = false;
  };
  const onPointerMove = (e: PointerEvent) => {
    if (dragFrom.current === null) return;
    let dx = e.clientX - dragFrom.current;
    // resist pulling past the first / last card instead of baring the deck
    if ((active === 0 && dx > 0) || (active === videos.length - 1 && dx < 0)) {
      dx *= 0.35;
    }
    if (Math.abs(dx) > 8) moved.current = true;
    setDrag(dx);
  };
  const endDrag = (e: PointerEvent) => {
    if (dragFrom.current === null) return;
    const dx = e.clientX - dragFrom.current;
    dragFrom.current = null;
    setDrag(0);
    if (Math.abs(dx) > travel.current * 0.3) go(dx < 0 ? 1 : -1);
  };
  /** a real drag must not trigger play / card select on release */
  const suppressClickAfterDrag = (e: MouseEvent) => {
    if (moved.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const dragging = dragFrom.current !== null && drag !== 0;

  return (
    <section id="reel" className="scroll-mt-20 overflow-hidden py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          code="06:00"
          kicker={course.reel.kicker}
          title={course.reel.title}
          sub={course.reel.sub}
        />
      </div>

      <div
        ref={deck}
        className="relative mt-14 h-[500px] cursor-grab select-none active:cursor-grabbing sm:h-[560px]"
        style={{ perspective: "1600px", touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={suppressClickAfterDrag}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
      >
        {videos.map((id, i) => {
          // fractional offset: cards follow the finger 1:1 while dragging
          const o = i - active + drag / travel.current;
          const abs = Math.abs(o);
          const hidden = abs > 2.3;
          const fade = narrow ? 0.3 : 0.14;
          return (
            <div
              key={id}
              aria-hidden={Math.round(o) !== 0}
              className={`absolute left-1/2 top-0 w-[min(64vw,270px)] sm:w-[290px] ${
                dragging
                  ? ""
                  : "transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.32,0.72,0.24,1)]"
              }`}
              style={{
                zIndex: 20 - Math.round(abs),
                opacity: hidden ? 0 : Math.max(0, 1 - abs * fade),
                pointerEvents: hidden ? "none" : "auto",
                transform: `translateX(calc(-50% + ${o * shift}%)) translateY(${
                  abs * -30
                }px) translateZ(${abs * -160}px) rotateY(${o * -6}deg) scale(${
                  Math.max(0.5, 1 - abs * 0.06)
                })`,
                transformStyle: "preserve-3d",
              }}
              onClick={i !== active ? () => setActive(i) : undefined}
            >
              <div
                className={`overflow-hidden rounded-[1.9rem] border-[5px] transition-colors duration-500 ${
                  i === active ? "border-ink shadow-phone" : "border-ink/40 shadow-soft"
                }`}
              >
                <SmartVideo
                  id={id}
                  mode="click"
                  rounded="rounded-[1.55rem]"
                  /* the deck keeps one phone-shaped frame, but not every clip
                     is 9:16 — letterbox rather than shave the sides off */
                  aspect="9 / 16"
                  fit="contain"
                  label={
                    i === active
                      ? t({ ar: "من الدورة", en: "From the course" })
                      : undefined
                  }
                />
              </div>
              {i !== active && (
                <div
                  aria-hidden
                  className="absolute inset-0 rounded-[1.9rem] bg-cream/25"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => go(-1)}
          disabled={active === 0}
          className="grid h-12 w-12 place-items-center rounded-full border border-line bg-paper text-ink shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift disabled:opacity-35"
        >
          <Icon name="chevronLeft" className="h-5 w-5" />
        </button>
        <div className="flex items-center" dir="ltr">
          {videos.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to ${i + 1}`}
              onClick={() => setActive(i)}
              className="group/dot grid h-9 w-8 place-items-center"
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === active
                    ? "w-6 bg-amber-2"
                    : "w-2 bg-ink/20 group-hover/dot:bg-ink/40"
                }`}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Next"
          onClick={() => go(1)}
          disabled={active === videos.length - 1}
          className="grid h-12 w-12 place-items-center rounded-full border border-line bg-paper text-ink shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift disabled:opacity-35"
        >
          <Icon name="chevronRight" className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
