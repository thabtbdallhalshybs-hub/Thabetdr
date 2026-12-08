"use client";
import { useEffect, useState } from "react";
import { site } from "@/lib/site.config";
type Kind = "consult" | "visit";
const init = { name: "", phone: "", visitType: site.visitTypes[0], date: "", time: "صباحاً", notes: "", website: "", consent: false };
type Status = "idle" | "sending" | "ok" | "error" | "unconfigured";

export default function RequestForm() {
  const [kind, setKind] = useState<Kind>("visit"), [v, setV] = useState(init), [errs, setErrs] = useState<Record<string, string>>({});
  const [step, setStep] = useState<"form" | "review">("form"), [status, setStatus] = useState<Status>("idle");
  useEffect(() => {
    const h = (e: MouseEvent) => { const a = (e.target as HTMLElement).closest<HTMLElement>("[data-kind]"); if (a) setKind(a.dataset.kind as Kind); };
    document.addEventListener("click", h); return () => document.removeEventListener("click", h);
  }, []);
  const set = (k: keyof typeof init, val: string | boolean) => setV((p) => ({ ...p, [k]: val }));
  const visit = kind === "visit";
  function review(e: React.FormEvent) {
    e.preventDefault(); setStatus("idle"); if (v.website) return;
    const er: Record<string, string> = {};
    if (v.name.trim().length < 3) er.name = "أدخل الاسم";
    if (!/^\+?[\d\s-]{8,16}$/.test(v.phone.trim())) er.phone = "رقم هاتف غير صحيح";
    if (visit && !v.date) er.date = "اختر تاريخاً";
    if (!v.consent) er.consent = "الموافقة مطلوبة";
    setErrs(er); if (!Object.keys(er).length) setStep("review");
  }
  const payload = { type: visit ? "appointment_request" : "consultation_request", name: v.name.trim(), phone: v.phone.trim(), notes: v.notes.trim(), website: v.website,
    ...(visit ? { visitType: v.visitType, preferredDate: v.date, preferredTime: v.time } : {}) };
  async function send() {
    setStatus("sending");
    try {
      const r = await fetch("/api/request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (r.status === 503) return setStatus("unconfigured");
      if (!r.ok) throw 0;
      setStatus("ok"); setStep("form"); setV(init); // لا حفظ محلي لأي بيانات
    } catch { setStatus("error"); }
  }
  const wa = site.clinic.whatsapp, waText = encodeURIComponent(`طلب ${visit ? "حجز" : "استشارة"} — ${v.name} — ${v.phone}`);
  return (
    <div>
      {step === "form" ? (
        <form onSubmit={review} noValidate>
          <div className="seg" role="group" aria-label="نوع الطلب">
            <button type="button" className="chip" aria-pressed={!visit} onClick={() => setKind("consult")}>طلب استشارة</button>
            <button type="button" className="chip" aria-pressed={visit} onClick={() => setKind("visit")}>حجز زيارة</button>
          </div>
          <label>الاسم<input autoComplete="name" value={v.name} onChange={(e) => set("name", e.target.value)} /><span className="err">{errs.name}</span></label>
          <label>رقم الهاتف<input type="tel" inputMode="tel" dir="ltr" autoComplete="tel" value={v.phone} onChange={(e) => set("phone", e.target.value)} /><span className="err">{errs.phone}</span></label>
          {visit && <>
            <label>نوع الزيارة<select value={v.visitType} onChange={(e) => set("visitType", e.target.value)}>{site.visitTypes.map((t) => <option key={t}>{t}</option>)}</select></label>
            <div className="row">
              <label style={{ flex: 1 }}>التاريخ المفضل<input type="date" min={new Date().toISOString().slice(0, 10)} value={v.date} onChange={(e) => set("date", e.target.value)} /><span className="err">{errs.date}</span></label>
              <label style={{ flex: 1 }}>الوقت المفضل<select value={v.time} onChange={(e) => set("time", e.target.value)}><option>صباحاً</option><option>ظهراً</option><option>مساءً</option></select></label>
            </div></>}
          <label>ملاحظات (اختياري)<textarea rows={3} maxLength={500} placeholder="تجنب كتابة معلومات صحية حساسة" value={v.notes} onChange={(e) => set("notes", e.target.value)} /></label>
          <label className="hp" aria-hidden="true">لا تملأ<input tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set("website", e.target.value)} /></label>
          <label style={{ display: "flex", gap: 10, alignItems: "flex-start" }}><input type="checkbox" style={{ minHeight: 24, width: 24 }} checked={v.consent} onChange={(e) => set("consent", e.target.checked)} /> أوافق على استخدام بياناتي للتواصل بخصوص طلبي وفق سياسة الخصوصية (تُضاف روابطها من العيادة).</label>
          <span className="err">{errs.consent}</span>
          <button className="btn pri" type="submit">مراجعة الطلب</button>
        </form>
      ) : (
        <div className="panel"><h3>راجع طلبك</h3>
          <ul>{[payload.name, payload.phone, ...(visit ? [payload.visitType, payload.preferredDate, payload.preferredTime] : []), payload.notes].filter(Boolean).map((x, i) => <li key={i}>{x}</li>)}</ul>
          <div className="row" style={{ marginTop: 14 }}><button className="btn" onClick={() => setStep("form")} disabled={status === "sending"}>تعديل</button><button className="btn pri" onClick={send} disabled={status === "sending"}>إرسال الطلب</button></div></div>
      )}
      <div aria-live="polite" style={{ marginTop: 14 }}>
        {status === "sending" && <div className="status">جارٍ إرسال الطلب…</div>}
        {status === "ok" && <div className="status">تم استلام طلبك. هذا ليس تأكيداً للموعد؛ سيتواصل معك فريق العيادة للتأكيد.</div>}
        {status === "error" && <div className="status bad">تعذر إرسال الطلب ولم يُستلم. حاول مرة أخرى أو تواصل مع العيادة.</div>}
        {status === "unconfigured" && <div className="status bad">لم تُربط قناة الإرسال بعد، لذلك <b>لم يصل الطلب إلى العيادة</b>.{" "}
          {wa ? <a href={`https://wa.me/${wa}?text=${waText}`}>أرسله بنفسك عبر واتساب</a> : "يرجى التواصل مع العيادة مباشرة عند إضافة بياناتها."}</div>}
      </div>
    </div>
  );
}
