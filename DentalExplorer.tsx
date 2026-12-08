"use client";
import { PARTS, type PartId } from "@/lib/anatomy";
import { useScene } from "./scene-context";
export default function DentalExplorer() {
  const { part, setPart } = useScene();
  return (
    <div className="panel side">
      <p className="eyebrow">استكشف السن</p><h2>داخل السن</h2>
      <p className="note">نموذج توضيحي تعليمي مبسّط وليس أداة تشخيص. يمكنك أيضاً لمس الجزء مباشرة في المجسم.</p>
      <div className="chips" role="group" aria-label="أجزاء السن">
        {(Object.keys(PARTS) as PartId[]).map((id) => <button key={id} className="chip" aria-pressed={part === id} onClick={() => setPart(part === id ? null : id)}>{PARTS[id].t}</button>)}
      </div>
      <div className="info" aria-live="polite">{part ? <><b>{PARTS[part].t}:</b> {PARTS[part].d}</> : "اختر جزءاً من السن لتراه مضاءً في النموذج."}</div>
    </div>
  );
}
