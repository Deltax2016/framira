import "server-only";
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

/**
 * Append-only visitor log.
 *
 * Nothing is aggregated or displayed yet — the job here is only to keep an
 * honest record of who came and who reached out, so the numbers exist when
 * we want to look at them.
 *
 * One JSON object per line, one file per month, so a month can be read with
 * `wc -l` / `jq` without loading the whole history:
 *   <ANALYTICS_DIR>/events-2026-07.jsonl
 *
 * The container filesystem is wiped on redeploy — mount a volume at
 * ANALYTICS_DIR in Coolify for the log to survive.
 */

export type EventName = "visit" | "whatsapp" | "contact_form";

export type TrackedEvent = {
  /** what happened */
  event: EventName;
  /** ISO-8601, always UTC */
  ts: string;
  /** stable per-browser id from localStorage — the closest thing to "a person" */
  visitorId?: string;
  /** resets when the tab is closed, so visits can be grouped into sittings */
  sessionId?: string;
  /** page it happened on */
  path?: string;
  /** ar | en */
  lang?: string;
  /** where the click came from, e.g. "hero", "pricing", "footer" */
  place?: string;
  /** first page of the session came from where */
  referrer?: string;
  /** "1440x900" */
  screen?: string;
  /** true the first time this browser is ever seen */
  firstVisit?: boolean;
  userAgent?: string;
  country?: string;
  /** salted hash — lets us spot one person across sessions without storing an IP */
  ipHash?: string;

  /* contact_form only — the lead itself, kept so a submission is never lost
     to a mail outage */
  name?: string;
  contact?: string;
  message?: string;
};

const DIR =
  process.env.ANALYTICS_DIR ?? path.join(process.cwd(), ".data", "analytics");

/** rotating the salt anonymises every past visitor for good */
const SALT = process.env.ANALYTICS_SALT ?? "framira-local-salt";

function monthFile(ts: string): string {
  return path.join(DIR, `events-${ts.slice(0, 7)}.jsonl`);
}

export function hashIp(ip: string | null): string | undefined {
  if (!ip) return undefined;
  return createHash("sha256").update(`${ip}|${SALT}`).digest("hex").slice(0, 16);
}

/**
 * Reads the caller's IP from whatever the proxy in front of us sets.
 * Coolify / Traefik send X-Forwarded-For; the first entry is the client.
 */
export function clientIp(headers: Headers): string | null {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return headers.get("x-real-ip") ?? headers.get("cf-connecting-ip");
}

/** Never throws: a failed write must not break the page it was fired from. */
export async function record(event: TrackedEvent): Promise<void> {
  try {
    await fs.mkdir(DIR, { recursive: true });
    await fs.appendFile(monthFile(event.ts), `${JSON.stringify(event)}\n`, "utf8");
  } catch (err) {
    console.error("[analytics] write failed:", err);
  }
}

export function analyticsDir(): string {
  return DIR;
}
