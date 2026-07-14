"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLang, type L } from "@/lib/i18n";
import Icon from "./Icon";

/* Timecode-styled section label — the site's signature motif */
export function Kicker({
  code,
  label,
  dark = false,
}: {
  code: string;
  label: L;
  dark?: boolean;
}) {
  const { t } = useLang();
  return (
    <span
      className={`kicker inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 ${
        dark
          ? "border-line-dark text-bone-2"
          : "border-line bg-paper/60 text-ink-2"
      }`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
      </span>
      {code}
      <span className="opacity-40">/</span>
      {t(label)}
    </span>
  );
}

export function SectionHead({
  code,
  kicker,
  title,
  sub,
  dark = false,
  align = "center",
}: {
  code: string;
  kicker: L;
  title: L;
  sub?: L;
  dark?: boolean;
  align?: "center" | "start";
}) {
  const { t, dir } = useLang();
  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center"
          ? "items-center text-center"
          : "items-start"
      }`}
    >
      <Kicker code={code} label={kicker} dark={dark} />
      <h2
        dir={dir}
        className={`font-display max-w-2xl text-4xl font-extrabold sm:text-5xl ${
          dark ? "text-bone" : "text-ink"
        } ${align === "start" ? "text-start" : ""}`}
      >
        {t(title)}
      </h2>
      {sub && (
        <p
          dir={dir}
          className={`max-w-xl text-base sm:text-lg ${
            dark ? "text-bone-2" : "text-ink-2"
          } ${align === "start" ? "text-start" : ""}`}
        >
          {t(sub)}
        </p>
      )}
    </div>
  );
}

type BtnProps = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "ghost" | "dark" | "amber-dark";
  size?: "md" | "lg";
  className?: string;
  external?: boolean;
  disabled?: boolean;
};

export function Btn({
  href,
  onClick,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external,
  disabled,
}: BtnProps) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-200 active:scale-[0.97] disabled:opacity-45 disabled:pointer-events-none";
  const sizes = {
    md: "px-6 py-3 text-[0.95rem]",
    lg: "px-8 py-4 text-base sm:text-lg",
  };
  const variants = {
    primary:
      "bg-amber text-ink shadow-soft hover:bg-amber-2 hover:shadow-lift hover:-translate-y-0.5",
    ghost:
      "border border-ink/15 bg-transparent text-ink hover:border-ink/40 hover:bg-paper",
    dark: "bg-ink text-bone hover:bg-cinema-2 hover:-translate-y-0.5 shadow-soft",
    "amber-dark":
      "bg-amber text-ink hover:bg-bone hover:-translate-y-0.5 shadow-phone",
  };
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  if (href) {
    const ext = external ?? href.startsWith("http");
    return (
      <Link
        href={href}
        className={cls}
        target={ext ? "_blank" : undefined}
        rel={ext ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} disabled={disabled}>
      {children}
    </button>
  );
}

export function WaIcon({ className = "w-5 h-5" }: { className?: string }) {
  return <Icon name="whatsapp" className={className} />;
}
