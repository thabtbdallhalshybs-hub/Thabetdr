"use client";
import { useState } from "react";
import { site } from "@/lib/site.config";
import { useScene } from "./scene-context";
export default function ServicesSection() {
  const { setFocus, setSingle } = useScene(), [sel, setSel] = useState<string | null>(null);
  const list = site.services.filter((s) => s.enabled), cur = list.find((s) => s.id === sel);
  return (
    <>
      <div><p className="eyebrow">الخدمات</p><h2>اختر خدمة وشاهد موضعها</h2><p className="note">الخدمات قابلة للتعديل وتُعتمد من الطبيب.</p></div>
      <div className="grid">
        {list.map((s) => <button key={s.id} className="svc" aria-pressed={sel === s.id} onClick={() => { setSel(s.id); setSingle(false); setFocus({ cam: s.cam, look: s.look }); }}><h3>{s.title}</h3><p>{s.text}</p></button>)}
      </div>
      {cur && <div className="panel" style={{ marginTop: 16 }}><h3 style={{ color: "var(--mint)" }}>{cur.title}</h3><p>{cur.text}</p>
        <a className="btn pri" href="#request" data-kind={cur.id === "exam" ? "consult" : "visit"} style={{ marginTop: 12 }}>اطلب هذه الخدمة</a></div>}
    </>
  );
}
