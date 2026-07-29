"use client";

import { useRef } from "react";
import { useLang } from "@/lib/i18n";
import { hero, waLink } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";
import SmartVideo from "@/components/SmartVideo";
import { Btn } from "@/components/ui";
import Icon from "@/components/Icon";

/**
 * Hero: headline left, a fanned 3-phone collage right.
 * The collage lives in a perspective container — phones tilt toward the
 * cursor and drift apart on scroll, so the camera angle feels alive.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { t, dir } = useLang();

  useGsap(root, ({ el }) => {
    // entrance
    gsap.fromTo(
      el.querySelectorAll("[data-hero-fade]"),
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.09, ease: "power2.out", delay: 0.1 }
    );
    gsap.fromTo(
      el.querySelectorAll("[data-phone]"),
      { y: 90, opacity: 0, rotateX: 18 },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.25,
      }
    );

    // scroll: phones drift at different speeds + whole stage tips back
    const phones = el.querySelectorAll<HTMLElement>("[data-phone]");
    phones.forEach((p, i) => {
      gsap.to(p, {
        yPercent: [-14, -4, -22][i % 3],
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: 0.6 },
      });
    });
    gsap.to(stage.current, {
      rotateX: 10,
      rotateY: -6,
      scale: 0.96,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top top", end: "bottom 20%", scrub: 0.6 },
    });

    // pointer tilt (desktop only)
    if (window.matchMedia("(pointer: fine)").matches) {
      const st = stage.current!;
      const qx = gsap.quickTo(st, "rotationY", { duration: 0.6, ease: "power2.out" });
      const qy = gsap.quickTo(st, "rotationX", { duration: 0.6, ease: "power2.out" });
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        qx(((e.clientX - r.left) / r.width - 0.5) * 7);
        qy(-((e.clientY - r.top) / r.height - 0.5) * 6);
      };
      el.addEventListener("mousemove", onMove);
      return () => el.removeEventListener("mousemove", onMove);
    }
  });

  return (
    <section
      ref={root}
      className="relative overflow-hidden pt-[72px]"
      aria-label="Intro"
    >
      {/* warm backdrop blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(242,169,0,0.16),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-180px] top-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(242,169,0,0.1),transparent)]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:pb-28 lg:pt-16">
        {/* text column — fixed on the left in both languages */}
        <div className="relative z-10 flex flex-col items-start gap-6">
          <span
            data-hero-fade
            className="kicker inline-flex items-center gap-2.5 rounded-full border border-line bg-paper/70 px-4 py-2 text-ink-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
            </span>
            REC
            <span className="opacity-40">/</span>
            <span dir={dir} className="tracking-normal normal-case font-body">
              {t(hero.badge)}
            </span>
          </span>

          <h1
            data-hero-fade
            dir={dir}
            className="font-display text-start text-[3.4rem] font-black leading-[1.04] text-ink sm:text-7xl lg:text-[5.2rem]"
          >
            {t(hero.h1a)}{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">{t(hero.h1b)}</span>
              <span
                aria-hidden
                className="absolute inset-x-[-4%] bottom-[0.08em] z-0 h-[0.42em] -rotate-1 rounded-md bg-amber/85"
              />
            </span>
          </h1>

          <p
            data-hero-fade
            dir={dir}
            className="max-w-xl text-start text-lg leading-relaxed text-ink-2 sm:text-xl"
          >
            {t(hero.sub)}
          </p>

          <div data-hero-fade data-track="hero" className="mt-2 flex flex-wrap items-center gap-3.5">
            {/* phones lead with the course, wider screens with the studio */}
            <Btn href="/course" size="lg" className="sm:hidden">
              <Icon name="play" className="h-5 w-5" />
              {t(hero.ctaCourse)}
            </Btn>
            <Btn href={waLink(t(hero.waMsg))} size="lg" className="max-sm:hidden">
              <Icon name="whatsapp" className="h-5 w-5" />
              {t(hero.ctaOrder)}
            </Btn>
            <Btn href="#stories" variant="ghost" size="lg">
              {t(hero.ctaWork)}
              <Icon name="chevronDown" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </Btn>
          </div>

          <p
            data-hero-fade
            dir={dir}
            className="flex items-center gap-2 text-sm font-medium text-ink-3"
          >
            <Icon name="clock" className="h-4 w-4 text-amber-2" />
            {t(hero.note)}
          </p>
        </div>

        {/* phone collage */}
        <div
          className="relative mx-auto w-full max-w-[560px]"
          style={{ perspective: "1400px" }}
        >
          <div
            ref={stage}
            className="relative grid grid-cols-3 items-end gap-3 sm:gap-4"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div data-phone className="relative" style={{ transform: "translateZ(-60px)" }}>
              <PhoneCard id="work-2" tilt="-rotate-6" />
            </div>
            <div data-phone className="relative z-10 -mb-6">
              <PhoneCard id="work-1" big />
            </div>
            <div data-phone className="relative" style={{ transform: "translateZ(-60px)" }}>
              <PhoneCard id="work-3" tilt="rotate-6" />
            </div>

            {/* floating chips */}
            <span
              aria-hidden
              className="kicker absolute -left-3 top-6 z-20 rounded-full bg-ink px-3 py-1.5 text-bone shadow-lift"
              style={{ transform: "translateZ(80px)" }}
            >
              00:48h
            </span>
            <span
              aria-hidden
              className="kicker absolute -right-2 top-1/4 z-20 rounded-full bg-amber px-3 py-1.5 text-ink shadow-lift"
              style={{ transform: "translateZ(100px)" }}
            >
              4K · 60fps
            </span>
            <WaveChip />
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneCard({
  id,
  big = false,
  tilt = "",
}: {
  id: string;
  big?: boolean;
  tilt?: string;
}) {
  return (
    <div
      className={`${tilt} overflow-hidden rounded-[1.7rem] border-[5px] border-ink bg-ink shadow-phone ${
        big ? "" : "opacity-95"
      }`}
    >
      <SmartVideo
        id={id}
        mode="ambient"
        rounded="rounded-[1.35rem]"
        showDuration={false}
      />
    </div>
  );
}

function WaveChip() {
  return (
    <span
      aria-hidden
      className="absolute -bottom-4 left-1/4 z-20 flex h-9 items-end gap-[3px] rounded-full bg-paper px-4 py-2 shadow-lift"
      style={{ transform: "translateZ(70px)" }}
    >
      {[5, 11, 7, 14, 9, 16, 6, 12, 8].map((h, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full bg-amber-2"
          style={{ height: `${h}px` }}
        />
      ))}
    </span>
  );
}
