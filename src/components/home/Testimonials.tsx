"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type MouseEvent,
  type CSSProperties,
} from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { media } from "@/lib/media";
import { testimonialsSection, testimonials } from "@/lib/content";
import { useNarrow } from "@/lib/use-narrow";
import { SectionHead } from "@/components/ui";
import SmartVideo from "@/components/SmartVideo";
import Icon from "@/components/Icon";

/**
 * Pseudo-3D deck: the active card sits front and center; neighbours
 * shrink, lift up and fall back with a slight turn — depth instead of a
 * flat slider. Swipe, arrows and keyboard all work.
 */
export default function Testimonials() {
  const { t, dir } = useLang();
  const [active, setActive] = useState(1);
  const [interacted, setInteracted] = useState(false);
  const [drag, setDrag] = useState(0);
  const narrow = useNarrow();
  const hovering = useRef(false);
  const dragStart = useRef<number | null>(null);
  const moved = useRef(false);
  const deck = useRef<HTMLDivElement>(null);
  /** px between two cards, measured when a drag starts */
  const travel = useRef(320);
  /** autoplay direction */
  const step = useRef(1);

  const count = testimonials.length;
  const shift = narrow ? 76 : 58;
  const go = useCallback(
    (delta: number) => {
      setActive((a) => Math.min(count - 1, Math.max(0, a + delta)));
    },
    [count]
  );

  /* gentle autoplay until first interaction — bounces at the ends rather
     than wrapping, which would fling the deck across every card at once */
  useEffect(() => {
    if (interacted) return;
    const idInt = window.setInterval(() => {
      if (hovering.current || document.hidden) return;
      setActive((a) => {
        if (a + step.current > count - 1 || a + step.current < 0) {
          step.current *= -1;
        }
        return a + step.current;
      });
    }, 6000);
    return () => window.clearInterval(idInt);
  }, [interacted, count]);

  /** how far the deck travels between two cards, in px.
      offsetWidth, not the bounding rect — the cards carry a 3D scale. */
  const slotTravel = () => {
    const card = deck.current?.firstElementChild as HTMLElement | null;
    return Math.max(120, ((card?.offsetWidth ?? 480) * shift) / 100);
  };

  const onPointerDown = (e: PointerEvent) => {
    dragStart.current = e.clientX;
    travel.current = slotTravel();
    moved.current = false;
  };
  const onPointerMove = (e: PointerEvent) => {
    if (dragStart.current === null) return;
    let dx = e.clientX - dragStart.current;
    // resist pulling past the first / last card instead of baring the deck
    if ((active === 0 && dx > 0) || (active === count - 1 && dx < 0)) dx *= 0.35;
    if (Math.abs(dx) > 8) moved.current = true;
    setDrag(dx);
  };
  const endDrag = (e: PointerEvent) => {
    if (dragStart.current === null) return;
    const dx = e.clientX - dragStart.current;
    dragStart.current = null;
    setDrag(0);
    if (Math.abs(dx) > travel.current * 0.3) {
      setInteracted(true);
      go(dx < 0 ? 1 : -1);
    }
  };
  /** a real drag must not trigger video play / card select on release */
  const suppressClickAfterDrag = (e: MouseEvent) => {
    if (moved.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <section
      id="testimonials"
      className="scroll-mt-24 overflow-hidden py-16 sm:py-24"
      aria-label={t(testimonialsSection.title)}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          code="00:03"
          kicker={testimonialsSection.kicker}
          title={testimonialsSection.title}
          sub={testimonialsSection.sub}
        />
      </div>

      <div
        ref={deck}
        className="relative mt-14 h-[460px] cursor-grab select-none active:cursor-grabbing sm:h-[480px]"
        style={{ perspective: "1500px", touchAction: "pan-y" }}
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={suppressClickAfterDrag}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { setInteracted(true); go(1); }
          if (e.key === "ArrowLeft") { setInteracted(true); go(-1); }
        }}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
      >
        {testimonials.map((item, i) => {
          // fractional offset: the deck follows the finger 1:1 while dragging
          const o = i - active + drag / travel.current;
          const abs = Math.abs(o);
          const hidden = abs > (narrow ? 1.3 : 2.3);
          const fade = narrow ? 0.38 : 0.16;
          const dragging = dragStart.current !== null && drag !== 0;
          return (
            <div
              key={i}
              aria-hidden={Math.round(o) !== 0}
              className={`absolute left-1/2 top-0 w-[min(88vw,540px)] ${
                dragging
                  ? ""
                  : "transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.32,0.72,0.24,1)]"
              }`}
              style={{
                zIndex: 20 - Math.round(abs),
                opacity: hidden ? 0 : Math.max(0, 1 - abs * fade),
                pointerEvents: hidden ? "none" : "auto",
                transform: `translateX(calc(-50% + ${o * shift}%)) translateY(${
                  abs * -26
                }px) translateZ(${abs * -130}px) rotateY(${o * -5}deg) scale(${
                  Math.max(0.5, 1 - abs * 0.07)
                })`,
                transformStyle: "preserve-3d",
              }}
              onClick={() => {
                if (i !== active) {
                  setInteracted(true);
                  setActive(i);
                }
              }}
            >
              <TCard item={item} active={i === active} onEngage={() => setInteracted(true)} />
            </div>
          );
        })}
      </div>

      {/* controls — same physical sides in both languages */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => { setInteracted(true); go(-1); }}
          disabled={active === 0}
          className="grid h-12 w-12 place-items-center rounded-full border border-line bg-paper text-ink shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift disabled:opacity-35"
        >
          <Icon name="chevronLeft" className="h-5 w-5" />
        </button>
        <div className="flex items-center" dir="ltr">
          {testimonials.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to ${i + 1}`}
              onClick={() => { setInteracted(true); setActive(i); }}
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
          onClick={() => { setInteracted(true); go(1); }}
          disabled={active === count - 1}
          className="grid h-12 w-12 place-items-center rounded-full border border-line bg-paper text-ink shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift disabled:opacity-35"
        >
          <Icon name="chevronRight" className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}

function TCard({
  item,
  active,
  onEngage,
}: {
  item: (typeof testimonials)[number];
  active: boolean;
  onEngage: () => void;
}) {
  const { t, dir } = useLang();
  const [zoom, setZoom] = useState(false);
  const narrow = useNarrow();

  /* a card pushed back in the deck always returns to the small player */
  useEffect(() => {
    if (!active) setZoom(false);
  }, [active]);

  /*
    The thumb takes the clip's own shape rather than a phone's — not every
    client films vertically, and forcing 9:16 cropped the square and
    landscape ones. Both states are inline lengths so the grow animates.
  */
  const entry = item.video ? media(item.video) : null;
  const ratio = entry ? entry.width / entry.height : 9 / 16;
  const thumbW = narrow ? 96 : 112;
  const inset = narrow ? 20 : 32;
  const box: CSSProperties = zoom
    ? {
        bottom: 16,
        insetInlineEnd: 16,
        width: "calc(100% - 2rem)",
        height: "calc(100% - 2rem)",
      }
    : {
        bottom: inset,
        insetInlineEnd: inset,
        width: thumbW,
        height: Math.round(thumbW / ratio),
      };

  return (
    <article
      className={`relative flex h-[440px] flex-col gap-4 rounded-frame border border-line bg-paper p-5 shadow-lift transition-shadow sm:h-[450px] sm:gap-5 sm:p-8 ${
        active ? "" : "shadow-soft"
      }`}
      onClick={active ? onEngage : undefined}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <Image
          src={item.avatar}
          alt={t(item.name)}
          width={56}
          height={56}
          className="h-12 w-12 rounded-full border border-line object-cover sm:h-14 sm:w-14"
        />
        <div className="flex min-w-0 flex-col">
          {/* a client's name must never be cut — it wraps instead */}
          <span dir={dir} className="line-clamp-2 font-display text-lg font-extrabold text-ink sm:text-xl">
            {t(item.name)}
          </span>
          {/* wraps rather than truncating — some roles carry a follower count */}
          <span dir={dir} className="line-clamp-2 text-sm font-medium text-ink-3">
            {t(item.role)}
          </span>
        </div>
        <span aria-hidden className="ms-auto font-display text-5xl font-black leading-none text-amber sm:text-6xl">
          &rdquo;
        </span>
      </div>

      <div className="flex min-h-0 flex-1 gap-3.5 sm:gap-5">
        <p
          dir={dir}
          className="flex-1 self-start text-start text-[0.94rem] leading-[1.5] text-ink-2 sm:text-[1.02rem] sm:leading-relaxed"
        >
          {t(item.quote)}
        </p>
        {/* keeps the quote wrapping around the corner the player floats in */}
        {item.video && <div aria-hidden className="w-24 shrink-0 sm:w-28" />}
      </div>

      {/*
        The player lives outside the flow so it can grow from its corner to
        the full card: both states pin bottom/end and animate width/height,
        which a flow→absolute switch could never transition.
      */}
      {item.video && (
        <div
          className="absolute z-20 grid place-items-center overflow-hidden rounded-2xl bg-cinema transition-all duration-[550ms] ease-[cubic-bezier(0.32,0.72,0.24,1)]"
          style={box}
          /* on a back card the click must still bring the card forward */
          onClick={active ? (e) => e.stopPropagation() : undefined}
        >
          <SmartVideo
            id={item.video}
            rounded="rounded-xl"
            showDuration={zoom}
            /* contain: the card is never the clip's shape once it is blown up */
            fit="contain"
            className="h-full w-full border-[3px] border-ink shadow-phone"
          />

          {/* collapsed: the whole thumb is one big "open" target */}
          {!zoom && active && (
            <button
              type="button"
              onClick={() => {
                onEngage();
                setZoom(true);
              }}
              aria-label={t({ ar: "تكبير الفيديو", en: "Expand video" })}
              className="group/zoom absolute inset-0 z-10 grid place-items-center bg-cinema/25 transition-colors hover:bg-cinema/10"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-cream/95 text-ink shadow-lift transition-transform duration-200 group-hover/zoom:scale-110">
                <Icon name="maximize" className="h-5 w-5" />
              </span>
            </button>
          )}

          {zoom && (
            <button
              type="button"
              onClick={() => setZoom(false)}
              aria-label={t({ ar: "إغلاق", en: "Close" })}
              className="absolute end-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-cream/95 text-ink shadow-lift backdrop-blur transition-transform duration-200 hover:scale-110"
            >
              <Icon name="x" className="h-5 w-5" />
            </button>
          )}
        </div>
      )}
    </article>
  );
}
