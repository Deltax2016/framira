import { NextResponse } from "next/server";
import { Resend } from "resend";
import { resendConfig } from "@/lib/server/env";
import { record, clientIp, hashIp } from "@/lib/server/analytics";

export const runtime = "nodejs";

type Payload = {
  name?: string;
  contact?: string;
  message?: string;
  type?: "contact" | "enroll";
};

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  const name = (body.name ?? "").trim().slice(0, 120);
  const contact = (body.contact ?? "").trim().slice(0, 200);
  const message = (body.message ?? "").trim().slice(0, 2000);
  const type = body.type === "enroll" ? "enroll" : "contact";

  if (!name || !contact) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  // logged before the mail attempt: a submission must survive even when the
  // mail service is unconfigured or down
  await record({
    event: "contact_form",
    ts: new Date().toISOString(),
    place: type,
    name,
    contact,
    message: message || undefined,
    userAgent: req.headers.get("user-agent")?.slice(0, 300) ?? undefined,
    ipHash: hashIp(clientIp(req.headers)),
  });

  const { apiKey, from, notifyTo } = resendConfig();
  if (!apiKey || !notifyTo) {
    // Email service not configured yet — tell the client to fall back
    // (the UI offers WhatsApp instead).
    return NextResponse.json(
      { ok: false, error: "not_configured" },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);
  const subject =
    type === "enroll"
      ? `تسجيل جديد في الدورة — ${name}`
      : `طلب جديد من الموقع — ${name}`;

  const { error } = await resend.emails.send({
    from,
    to: [notifyTo],
    replyTo: contact.includes("@") ? contact : undefined,
    subject,
    html: `
      <div style="font-family:sans-serif;line-height:1.7">
        <h2 style="margin:0 0 12px">${type === "enroll" ? "Course enrollment" : "New request"} — FRAMIRA</h2>
        <p><b>Name:</b> ${esc(name)}</p>
        <p><b>Contact:</b> ${esc(contact)}</p>
        ${message ? `<p><b>Message:</b><br/>${esc(message)}</p>` : ""}
      </div>`,
  });

  if (error) {
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  // best-effort confirmation to the visitor when they left an email
  if (contact.includes("@")) {
    await resend.emails
      .send({
        from,
        to: [contact],
        subject: "وصلنا طلبك — FRAMIRA | We got your request",
        html: `
          <div style="font-family:sans-serif;line-height:1.8">
            <p dir="rtl">أهلًا ${esc(name)}! وصلنا طلبك وسنرجع لك بأقرب وقت.</p>
            <p>Hi ${esc(name)}! We received your request and will get back to you shortly.</p>
            <p style="color:#888">— FRAMIRA</p>
          </div>`,
      })
      .catch(() => {});
  }

  return NextResponse.json({ ok: true });
}
