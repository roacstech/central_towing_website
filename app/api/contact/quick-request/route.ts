import { NextResponse } from "next/server";

// Sends the quick-request form to your inbox using Resend (https://resend.com).
// Required env vars (.env.local):
//   RESEND_API_KEY=re_xxxxxxxx
//   QUICK_REQUEST_TO=info@centraltowing.net            (optional, this is the default)
//   QUICK_REQUEST_FROM="Central Towing <onboarding@resend.dev>"   (use your verified domain in production)

const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .slice(0, 500);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { name, phone, location, service, page, website } = body;

  // Honeypot filled in = bot. Pretend success and drop it.
  if (website) return NextResponse.json({ ok: true });

  if (
    typeof name !== "string" ||
    typeof phone !== "string" ||
    typeof location !== "string" ||
    !name.trim() ||
    !location.trim() ||
    phone.replace(/\D/g, "").length < 10
  ) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[quick-request] RESEND_API_KEY is not set");
    return NextResponse.json({ error: "Email service not configured" }, { status: 503 });
  }

  const to = process.env.QUICK_REQUEST_TO ?? "info@centraltowing.net";
  const from =
    process.env.QUICK_REQUEST_FROM ?? "Central Towing <onboarding@resend.dev>";

  const html = `
    <h2>New tow request</h2>
    <p><b>Name:</b> ${esc(name)}</p>
    <p><b>Phone:</b> <a href="tel:${esc(phone)}">${esc(phone)}</a></p>
    <p><b>Location:</b> ${esc(location)}</p>
    <p><b>Needs:</b> ${esc(service)}</p>
    <p style="color:#888">Sent from page: ${esc(page)}</p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Tow request: ${esc(service)} (${esc(name)})`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[quick-request] Resend error", await res.text());
    return NextResponse.json({ error: "Could not send" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}