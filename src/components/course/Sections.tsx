"use client";

import { useRef } from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { course, waLink } from "@/lib/content";
import { useGsap, gsap } from "@/lib/gsap";
import { SectionHead, Kicker } from "@/components/ui";
import Icon from "@/components/Icon";

/* ------------------------------------------------------------------ */
/* Benefits — what you get                                              */
/* ------------------------------------------------------------------ */

export function Benefits() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();

  useGsap(root, ({ el }) => {
    gsap.fromTo(
      el.querySelectorAll("[data-card]"),
      { y: 26, opacity: 0, scale: 0.97 },
      {
        y: 0, opacity: 1, scale: 1, duration: 0.45,
        stagger: { each: 0.06, grid: "auto" },
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 74%", once: true },
      }
    );
  });

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <SectionHead
        code="01:00"
        kicker={course.benefits.kicker}
        title={course.benefits.title}
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {course.benefits.items.map((b, i) => (
          <article
            key={i}
            data-card
            className="group flex flex-col gap-4 rounded-card border border-line bg-paper p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <span className="grid h-13 w-13 place-items-center rounded-2xl bg-cream-2 text-ink transition-colors duration-300 group-hover:bg-amber">
              <Icon name={b.icon} className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <h3 dir={dir} className="font-display text-start text-2xl font-extrabold text-ink">
              {t(b.title)}
            </h3>
            <p dir={dir} className="text-start text-[0.98rem] leading-relaxed text-ink-2">
              {t(b.desc)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Syllabus — timeline that draws itself                                */
/* ------------------------------------------------------------------ */

/** Exclusive accordion: opening one <details> closes its siblings. */
function closeSiblings(e: React.SyntheticEvent<HTMLDetailsElement>, scope: string) {
  const d = e.currentTarget;
  if (!d.open) return;
  d.closest(scope)
    ?.querySelectorAll<HTMLDetailsElement>("details[open]")
    .forEach((o) => {
      if (o !== d) o.open = false;
    });
}

export function Syllabus() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();

  useGsap(root, ({ el }) => {
    const rail = el.querySelector<HTMLElement>("[data-rail]");
    gsap.fromTo(
      rail,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: el.querySelector("[data-modules]"),
          start: "top 70%",
          end: "bottom 55%",
          scrub: 0.5,
        },
      }
    );
    el.querySelectorAll<HTMLElement>("[data-module]").forEach((m) => {
      gsap.fromTo(
        m,
        { x: 34, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.5, ease: "power2.out",
          scrollTrigger: { trigger: m, start: "top 80%", once: true },
        }
      );
    });
  });

  return (
    <section ref={root} className="grain relative overflow-hidden bg-cinema py-20 sm:py-28">
      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHead
          code="02:00"
          kicker={course.syllabus.kicker}
          title={course.syllabus.title}
          sub={course.syllabus.sub}
          dark
        />

        <div data-modules className="relative mt-16 ps-9 sm:ps-12">
          {/* rail */}
          <div aria-hidden className="absolute bottom-3 start-[15px] top-3 w-[3px] rounded-full bg-line-dark sm:start-[19px]" />
          <div
            data-rail
            aria-hidden
            className="absolute bottom-3 start-[15px] top-3 w-[3px] origin-top rounded-full bg-amber sm:start-[19px]"
          />

          <ol className="flex flex-col gap-5">
            {course.syllabus.modules.map((m, i) => (
              <li key={i} data-module className="relative">
                <span
                  aria-hidden
                  className="absolute -start-9 top-6 grid h-8 w-8 place-items-center rounded-full border-2 border-amber bg-cinema font-mono text-[0.7rem] font-bold text-amber sm:-start-12 sm:h-10 sm:w-10 sm:text-xs"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <details
                  className="group rounded-card border border-line-dark bg-cinema-2/80 transition-colors open:border-amber/40 hover:border-bone-2/40"
                  open={i === 0}
                  onToggle={(e) => closeSiblings(e, "[data-modules]")}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 dir={dir} className="font-display text-start text-xl font-extrabold text-bone sm:text-2xl">
                      {t(m.title)}
                    </h3>
                    <Icon
                      name="chevronDown"
                      className="h-5 w-5 shrink-0 text-bone-2 transition-transform duration-300 group-open:rotate-180"
                    />
                  </summary>
                  <ul className="flex flex-col gap-2.5 px-6 pb-6">
                    {m.points.map((p, j) => (
                      <li key={j} dir={dir} className="flex items-start gap-2.5 text-start text-[0.95rem] text-bone-2">
                        <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-amber" />
                        {t(p)}
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Instructor                                                           */
/* ------------------------------------------------------------------ */

export function Instructor() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();
  const c = course.instructor;

  useGsap(root, ({ el }) => {
    gsap.fromTo(
      el.querySelector("[data-photo]"),
      { y: 40, opacity: 0, rotate: -4 },
      {
        y: 0, opacity: 1, rotate: -2, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      }
    );
    gsap.fromTo(
      el.querySelectorAll("[data-fade]"),
      { y: 22, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      }
    );
  });

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid items-center gap-12 rounded-frame border border-line bg-paper p-8 shadow-soft sm:p-12 lg:grid-cols-[auto_1fr] lg:gap-16">
        <div data-photo className="relative mx-auto w-64 shrink-0 sm:w-72">
          <div className="overflow-hidden rounded-frame border-4 border-cream-2 shadow-lift">
            <Image
              src="/images/farah-portrait.jpg"
              alt={t(c.name)}
              width={640}
              height={800}
              className="h-auto w-full object-cover"
            />
          </div>
          <span className="kicker absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-4 py-1.5 text-bone shadow-lift">
            FRAMIRA · EST. 2021
          </span>
        </div>
        <div className="flex flex-col items-start gap-5">
          <span data-fade>
            <Kicker code="03:00" label={c.kicker} />
          </span>
          <h2 data-fade dir={dir} className="font-display text-start text-4xl font-black text-ink sm:text-5xl">
            {t(c.name)}
          </h2>
          <p data-fade dir={dir} className="max-w-2xl text-start text-[1.05rem] leading-relaxed text-ink-2">
            {t(c.bio)}
          </p>
          <div data-fade className="mt-1 flex flex-wrap gap-2.5">
            {c.chips.map((chip, i) => (
              <span
                key={i}
                dir={dir}
                className="rounded-full border border-line bg-cream px-4 py-1.5 text-sm font-bold text-ink-2"
              >
                {t(chip)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Audience                                                             */
/* ------------------------------------------------------------------ */

export function Audience() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();

  useGsap(root, ({ el }) => {
    gsap.fromTo(
      el.querySelectorAll("[data-card]"),
      { y: 26, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 76%", once: true },
      }
    );
  });

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
      <SectionHead
        code="04:00"
        kicker={course.audience.kicker}
        title={course.audience.title}
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {course.audience.items.map((a, i) => (
          <article
            key={i}
            data-card
            className="flex flex-col gap-3.5 rounded-card border border-line bg-cream-2/70 p-6 transition-colors hover:bg-cream-2"
          >
            <span className="grid h-12 w-12 place-items-center rounded-full bg-paper text-amber-2 shadow-soft">
              <Icon name={a.icon} className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <h3 dir={dir} className="font-display text-start text-xl font-extrabold text-ink">
              {t(a.title)}
            </h3>
            <p dir={dir} className="text-start text-sm leading-relaxed text-ink-2">
              {t(a.desc)}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Student reviews                                                      */
/* ------------------------------------------------------------------ */

export function Reviews() {
  const root = useRef<HTMLElement>(null);
  const { t, dir } = useLang();

  useGsap(root, ({ el }) => {
    gsap.fromTo(
      el.querySelectorAll("[data-card]"),
      { y: 26, opacity: 0, rotate: (i: number) => (i % 2 ? 1.5 : -1.5) },
      {
        y: 0, opacity: 1, rotate: 0, duration: 0.5, stagger: 0.09, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 76%", once: true },
      }
    );
  });

  return (
    <section ref={root} className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
      <SectionHead
        code="05:00"
        kicker={course.reviews.kicker}
        title={course.reviews.title}
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {course.reviews.items.map((r, i) => (
          <figure
            key={i}
            data-card
            className="flex flex-col gap-4 rounded-card border border-line bg-paper p-6 shadow-soft"
          >
            <div className="flex items-center justify-between gap-3">
              <figcaption dir={dir} className="font-display text-xl font-extrabold text-ink">
                {t(r.name)}
              </figcaption>
              <span className="flex gap-0.5 text-amber" aria-label={`${r.stars}/5`}>
                {Array.from({ length: 5 }).map((_, j) => (
                  <Icon
                    key={j}
                    name="star"
                    className={`h-4 w-4 ${j < r.stars ? "" : "opacity-20"}`}
                  />
                ))}
              </span>
            </div>
            <blockquote dir={dir} className="text-start text-[0.95rem] leading-relaxed text-ink-2">
              {t(r.text)}
            </blockquote>
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                  */
/* ------------------------------------------------------------------ */

export function Faq() {
  const { t, dir } = useLang();
  return (
    <section data-track="course-faq" className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
      <SectionHead
        code="07:00"
        kicker={course.faq.kicker}
        title={course.faq.title}
      />
      <div className="mt-12 flex flex-col gap-3" data-faq>
        {course.faq.items.map((f, i) => (
          <details
            key={i}
            className="group rounded-card border border-line bg-paper shadow-soft transition-colors open:border-amber/60"
            onToggle={(e) => closeSiblings(e, "[data-faq]")}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 [&::-webkit-details-marker]:hidden">
              <h3 dir={dir} className="text-start text-[1.05rem] font-bold text-ink">
                {t(f.q)}
              </h3>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-cream-2 text-ink transition-all duration-300 group-open:rotate-180 group-open:bg-amber">
                <Icon name="chevronDown" className="h-4 w-4" />
              </span>
            </summary>
            <p dir={dir} className="px-6 pb-6 text-start leading-relaxed text-ink-2">
              {t(f.a)}
              {f.waLink && (
                <>
                  {" "}
                  <a
                    href={waLink(t(course.pricing.waMsg))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-bold text-ink underline decoration-amber decoration-2 underline-offset-4 transition-colors hover:text-amber-2"
                  >
                    <Icon name="whatsapp" className="h-4 w-4" />
                    {t(f.waLink)}
                  </a>
                </>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
