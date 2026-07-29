"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { useLang } from "@/lib/i18n";
import {
  footer,
  hero,
  waLink,
  INSTAGRAM,
  TIKTOK,
  YOUTUBE,
  EMAIL,
  MADA_TECH,
} from "@/lib/content";
import Icon from "./Icon";

export default function Footer() {
  const { t, dir } = useLang();
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "fail">(
    "idle"
  );

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: "contact" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("ok");
      form.reset();
    } catch {
      setStatus("fail");
    }
  }

  return (
    <footer id="contact" className="grain relative overflow-hidden bg-cinema text-bone">
      <div className="relative z-10 mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        {/* contact form */}
        <div className="flex flex-col gap-6">
          <h2 dir={dir} className="font-display text-4xl font-extrabold sm:text-5xl">
            {t(footer.contactTitle)}
          </h2>
          <p dir={dir} className="max-w-md text-bone-2">
            {t(footer.contactSub)}
          </p>
          <form onSubmit={submit} className="flex max-w-lg flex-col gap-3.5">
            <div className="grid gap-3.5 sm:grid-cols-2">
              <label className="flex min-w-0 flex-col gap-1.5">
                <span dir={dir} className="text-sm font-semibold text-bone-2">
                  {t(footer.form.name)}
                </span>
                <input
                  required
                  name="name"
                  dir={dir}
                  autoComplete="name"
                  className="h-12 w-full min-w-0 rounded-2xl border border-line-dark bg-cinema-2 px-4 text-bone placeholder:text-bone-2/50 focus:border-amber"
                />
              </label>
              <label className="flex min-w-0 flex-col gap-1.5">
                <span dir={dir} className="text-sm font-semibold text-bone-2">
                  {t(footer.form.contact)}
                </span>
                <input
                  required
                  name="contact"
                  dir="ltr"
                  autoComplete="email"
                  inputMode="email"
                  className="h-12 w-full min-w-0 rounded-2xl border border-line-dark bg-cinema-2 px-4 text-bone placeholder:text-bone-2/50 focus:border-amber"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1.5">
              <span dir={dir} className="text-sm font-semibold text-bone-2">
                {t(footer.form.message)}
              </span>
              <textarea
                name="message"
                dir={dir}
                rows={3}
                className="w-full min-w-0 resize-none rounded-2xl border border-line-dark bg-cinema-2 px-4 py-3 text-bone placeholder:text-bone-2/50 focus:border-amber"
              />
            </label>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center gap-2 rounded-full bg-amber px-7 py-3.5 font-bold text-ink transition-all hover:-translate-y-0.5 hover:bg-bone disabled:opacity-50"
              >
                {status === "sending" ? t(footer.form.sending) : t(footer.form.send)}
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </button>
              <a
                href={waLink(t(hero.waMsg))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line-dark px-6 py-3.5 font-semibold text-bone transition-colors hover:border-amber hover:text-amber"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
                WhatsApp
              </a>
            </div>
            <p
              dir={dir}
              role="status"
              aria-live="polite"
              className={`min-h-6 text-sm font-medium ${
                status === "ok"
                  ? "text-amber"
                  : status === "fail"
                    ? "text-red-400"
                    : "text-transparent"
              }`}
            >
              {status === "ok"
                ? t(footer.form.ok)
                : status === "fail"
                  ? t(footer.form.fail)
                  : "·"}
            </p>
          </form>
        </div>

        {/* brand / links */}
        <div className="flex flex-col justify-between gap-10">
          <div className="flex flex-col gap-4">
            <Image
              src="/images/framira-logo-dark.png"
              alt="FRAMIRA"
              width={871}
              height={595}
              sizes="176px"
              className="h-auto w-44"
            />
            <p dir={dir} className="max-w-sm text-bone-2">
              {t(footer.tagline)}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full border border-line-dark text-bone-2 transition-colors hover:border-amber hover:text-amber"
              >
                <Icon name="instagram" className="h-5 w-5" />
              </a>
              <a
                href={TIKTOK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="grid h-11 w-11 place-items-center rounded-full border border-line-dark text-bone-2 transition-colors hover:border-amber hover:text-amber"
              >
                <Icon name="tiktok" className="h-5 w-5" />
              </a>
              <a
                href={YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="grid h-11 w-11 place-items-center rounded-full border border-line-dark text-bone-2 transition-colors hover:border-amber hover:text-amber"
              >
                <Icon name="youtube" className="h-5 w-5" />
              </a>
              <a
                href={waLink(t(hero.waMsg))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-line-dark text-bone-2 transition-colors hover:border-amber hover:text-amber"
              >
                <Icon name="whatsapp" className="h-5 w-5" />
              </a>
            </div>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex w-fit items-center gap-2.5 text-sm font-medium text-bone-2 transition-colors hover:text-amber"
              dir="ltr"
            >
              <Icon name="mail" className="h-4.5 w-4.5" />
              {EMAIL}
            </a>
          </div>
          <div className="flex flex-col gap-3 border-t border-line-dark pt-6">
            <p dir={dir} className="text-sm text-bone-2/80">
              {t(footer.note)}
            </p>
            <p className="kicker text-bone-2/60">
              © {new Date().getFullYear()} FRAMIRA — {t(footer.rights)}
            </p>
            <p dir={dir} className="kicker flex flex-wrap items-center gap-1.5 text-bone-2/60">
              {t(footer.builtBy)}
              <a
                href={MADA_TECH}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-bone-2 transition-colors hover:text-amber"
                dir="ltr"
              >
                MADA-TECH
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
