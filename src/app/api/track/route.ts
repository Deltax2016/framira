import {
  record,
  clientIp,
  hashIp,
  type EventName,
  type TrackedEvent,
} from "@/lib/server/analytics";

export const runtime = "nodejs";

type Payload = {
  event?: string;
  visitorId?: string;
  sessionId?: string;
  path?: string;
  lang?: string;
  place?: string;
  referrer?: string;
  screen?: string;
  firstVisit?: boolean;
};

const EVENTS: EventName[] = ["visit", "whatsapp", "contact_form"];

/** trims and caps a field so a crafted payload can't bloat the log */
const clean = (v: unknown, max = 200): string | undefined => {
  if (typeof v !== "string") return undefined;
  const s = v.trim().slice(0, max);
  return s.length ? s : undefined;
};

export async function POST(req: Request) {
  // sendBeacon posts a Blob, so the body is read as text either way
  let body: Payload;
  try {
    body = JSON.parse(await req.text()) as Payload;
  } catch {
    return new Response(null, { status: 400 });
  }

  const event = EVENTS.find((e) => e === body.event);
  if (!event) return new Response(null, { status: 400 });

  const entry: TrackedEvent = {
    event,
    ts: new Date().toISOString(),
    visitorId: clean(body.visitorId, 40),
    sessionId: clean(body.sessionId, 40),
    path: clean(body.path, 300),
    lang: clean(body.lang, 8),
    place: clean(body.place, 60),
    referrer: clean(body.referrer, 300),
    screen: clean(body.screen, 20),
    firstVisit: body.firstVisit === true ? true : undefined,
    userAgent: clean(req.headers.get("user-agent"), 300),
    country: clean(
      req.headers.get("cf-ipcountry") ?? req.headers.get("x-vercel-ip-country"),
      8
    ),
    ipHash: hashIp(clientIp(req.headers)),
  };

  await record(entry);

  // 204 keeps sendBeacon quiet and costs no body
  return new Response(null, { status: 204 });
}
