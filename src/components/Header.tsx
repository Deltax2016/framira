"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang } from "@/lib/i18n";
import { nav } from "@/lib/content";
import Icon from "./Icon";

export function LangToggle({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language"
      className={`flex items-center rounded-full border p-1 text-xs font-bold ${
        dark ? "border-line-dark" : "border-line bg-paper/70"
      }`}
    >
      {(["ar", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-2.5 transition-colors sm:px-3 sm:py-1.5 ${
            lang === l
              ? "bg-ink text-bone"
              : dark
                ? "text-bone-2 hover:text-bone"
                : "text-ink-2 hover:text-ink"
          }`}
        >
          {l === "ar" ? "عربي" : "EN"}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const { t } = useLang();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const onCourse = pathname?.startsWith("/course");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "/#services", label: nav.services },
    { href: "/#stories", label: nav.work },
    { href: "/#testimonials", label: nav.testimonials },
    { href: "/#pricing", label: nav.pricing },
  ];

  return (
    <header
      data-track="header"
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line bg-cream/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-5 sm:gap-4 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center"
          aria-label="FRAMIRA — Home"
        >
          {/* full lockup on ≥sm, badge only on small screens */}
          <Image
            src="/images/framira-lockup.png"
            alt="FRAMIRA"
            width={1409}
            height={315}
            priority
            sizes="180px"
            className="hidden h-10 w-auto sm:block"
          />
          <Image
            src="/images/framira-mark.png"
            alt="FRAMIRA"
            width={467}
            height={315}
            priority
            sizes="64px"
            className="h-10 w-auto sm:hidden"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-ink-2 transition-colors hover:bg-cream-2 hover:text-ink"
            >
              {t(l.label)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LangToggle />
          <Link
            href="/course"
            className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2.5 text-sm font-bold shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift sm:px-5 sm:text-[0.95rem] ${
              onCourse ? "bg-ink text-bone" : "bg-amber text-ink hover:bg-amber-2"
            }`}
          >
            <Icon name="play" className="h-4 w-4 shrink-0" />
            {/* the full label doesn't fit next to the language toggle on
                phones, and on the narrowest ones only the icon does */}
            <span className="max-[359px]:hidden sm:hidden">{t(nav.courseShort)}</span>
            <span className="max-sm:hidden">{t(nav.course)}</span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper/70 text-ink lg:hidden"
          >
            <Icon name={open ? "x" : "sliders"} className="h-5 w-5 rotate-90" />
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={`overflow-hidden bg-cream/95 backdrop-blur-xl transition-[max-height] duration-300 lg:hidden ${
          open ? "max-h-[420px] border-t border-line" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 text-lg font-semibold text-ink hover:bg-cream-2"
            >
              {t(l.label)}
            </Link>
          ))}
          <Link
            href="/course"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-amber px-4 py-3.5 text-lg font-bold text-ink"
          >
            <Icon name="play" className="h-4 w-4" />
            {t(nav.course)}
          </Link>
        </nav>
      </div>
    </header>
  );
}
