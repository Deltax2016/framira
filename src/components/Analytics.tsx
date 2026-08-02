"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "@/lib/i18n";

/**
 * Fire-and-forget visitor log.
 *
 * Records two things the studio actually cares about: someone opened a page,
 * and someone reached out over WhatsApp. Every payload is best-effort — if
 * the request fails the visitor never notices.
 *
 * WhatsApp clicks are caught by one delegated listener instead of wiring a
 * handler into each of the buttons scattered across the hero, pricing,
 * footer and course page.
 */

const VISITOR_KEY = "framira-visitor";
const SESSION_KEY = "framira-session";

type Payload = Record<string, unknown>;

declare global {
  interface Window {
    /** injected by the Mada-Tech script in the root layout */
    ea?: (name: string, props?: Payload) => void;
  }
}

/** Mada-Tech event. Silent if the script is blocked or still loading. */
function ea(name: string, props?: Payload): void {
  try {
    window.ea?.(name, props);
  } catch {
    /* an analytics failure is never worth breaking a click over */
  }
}

function id(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function send(payload: Payload): void {
  const body = JSON.stringify(payload);
  try {
    // survives the tab navigating away to WhatsApp
    if (navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) {
      return;
    }
  } catch {
    /* fall through to fetch */
  }
  void fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

export default function Analytics() {
  const pathname = usePathname();
  const { lang } = useLang();
  const ids = useRef<{ visitor: string; session: string; first: boolean } | null>(null);
  /** a client-side route change re-runs the effect — don't log the same page twice */
  const lastPath = useRef<string | null>(null);

  /* identity: visitor persists across visits, session dies with the tab */
  useEffect(() => {
    if (ids.current) return;
    let visitor: string | null = null;
    let session: string | null = null;
    let first = false;
    try {
      visitor = localStorage.getItem(VISITOR_KEY);
      if (!visitor) {
        visitor = id();
        localStorage.setItem(VISITOR_KEY, visitor);
        first = true;
      }
      session = sessionStorage.getItem(SESSION_KEY);
      if (!session) {
        session = id();
        sessionStorage.setItem(SESSION_KEY, session);
      }
    } catch {
      // private mode or storage blocked — still log, just without identity
    }
    ids.current = { visitor: visitor ?? "", session: session ?? "", first };
  }, []);

  /* one "visit" per page, including client-side navigations */
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    const who = ids.current;
    send({
      event: "visit",
      visitorId: who?.visitor,
      sessionId: who?.session,
      firstVisit: who?.first === true,
      path: pathname,
      lang,
      referrer: document.referrer || undefined,
      screen: `${window.screen.width}x${window.screen.height}`,
    });
    // `lang` is deliberately not a dependency: switching language mid-page is
    // not a new visit
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  /*
    Two intents the page-view tracking can't see: leaving for WhatsApp, and
    heading into the course. One delegated listener beats wiring a handler
    into every button scattered across the hero, pricing, footer and header.
  */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]");
      if (!link) return;
      const place = placeOf(link);

      if (/(?:wa\.me|whatsapp\.com)/i.test(link.href)) {
        const who = ids.current;
        send({
          event: "whatsapp",
          visitorId: who?.visitor,
          sessionId: who?.session,
          path: pathname,
          lang,
          place,
        });
        ea("whatsapp_click", { place, path: pathname, lang });
        return;
      }

      // already on the course page, so the header button is a no-op there
      const toCourse =
        link.origin === window.location.origin &&
        link.pathname.startsWith("/course") &&
        !pathname.startsWith("/course");
      if (toCourse) ea("course_click", { place, path: pathname, lang });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname, lang]);

  return null;
}

/** best label available for where on the page the click happened */
function placeOf(el: Element): string {
  const marked = el.closest<HTMLElement>("[data-track]");
  if (marked?.dataset.track) return marked.dataset.track;
  const region = el.closest<HTMLElement>("section, footer, header");
  return region?.id || region?.getAttribute("aria-label") || "page";
}
