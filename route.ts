import { NextResponse } from "next/server";
// واجهة خلفية: تتحقق من الطلب وتمرره إلى Webhook مهيأ على الخادم. لا تُرجع نجاحاً إلا بعد قبول الـWebhook فعلياً.
const hits = new Map<string, number[]>();
const bad = (s: number, error: string) => NextResponse.json({ error }, { status: s });
const str = (x: unknown, max: number) => (typeof x === "string" ? x.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const origin = req.headers.get("origin"), host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return bad(403, "origin");
  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim(), now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 5) return bad(429, "rate");
  hits.set(ip, [...recent, now]);
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return bad(400, "json"); }
  if (b.website) return NextResponse.json({ ok: true }); // فخ للروبوتات
  const type = b.type === "appointment_request" ? "appointment_request" : b.type === "consultation_request" ? "consultation_request" : "";
  const name = str(b.name, 80), phone = str(b.phone, 20);
  if (!type || name.length < 3 || !/^\+?[\d\s-]{8,16}$/.test(phone)) return bad(422, "invalid");
  const clean = { type, name, phone, notes: str(b.notes, 500), visitType: str(b.visitType, 40), preferredDate: str(b.preferredDate, 10), preferredTime: str(b.preferredTime, 10), receivedAt: new Date().toISOString() };
  const url = process.env.BOOKING_WEBHOOK_URL;
  if (!url) return bad(503, "not_configured");
  try {
    const secret = process.env.BOOKING_WEBHOOK_SECRET;
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", ...(secret ? { Authorization: `Bearer ${secret}` } : {}) }, body: JSON.stringify(clean) });
    if (!r.ok) return bad(502, "upstream");
    return NextResponse.json({ ok: true });
  } catch { return bad(502, "upstream"); }
}
