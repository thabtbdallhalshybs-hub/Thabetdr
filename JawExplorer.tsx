"use client";
import { useScene } from "./scene-context";
export default function JawExplorer() {
  const { tooth, single, setSingle } = useScene();
  return (
    <div className="panel side">
      <p className="eyebrow">الفكّان</p><h2>الأسنان في مكانها</h2>
      <p>أدِر النموذج بإصبعك أو بالمؤشر، ثم المس أي سن لمعرفة نوعه.</p>
      <div className="info" aria-live="polite">{tooth ? <><b>{tooth.kind}</b> — الفك {tooth.side}. نموذج توضيحي مبسط.</> : null}</div>
      <div className="row">
        <button className="chip" aria-pressed={!single} onClick={() => setSingle(false)}>منظور الفك</button>
        <button className="chip" aria-pressed={single} disabled={!tooth} onClick={() => setSingle(true)}>سن منفرد</button>
      </div>
    </div>
  );
}
