"use client";
import { useEffect, useRef, useState } from "react";
export function useMedia(q: string) {
  const [m, set] = useState(false);
  useEffect(() => { const mq = matchMedia(q); set(mq.matches); const f = () => set(mq.matches); mq.addEventListener("change", f); return () => mq.removeEventListener("change", f); }, [q]);
  return m;
}
export const useReducedMotion = () => useMedia("(prefers-reduced-motion: reduce)");
export const useIsMobile = () => useMedia("(max-width: 800px)");
// سحب لتدوير النموذج دون اعتراض النقر على عناصر الواجهة
export function useDragRotation() {
  const rot = useRef(0);
  useEffect(() => {
    let x: number | null = null;
    const skip = (t: EventTarget | null) => !!(t as HTMLElement)?.closest?.(".panel,button,a,input,select,textarea,summary,header,form,details,.svc");
    const down = (e: PointerEvent) => { if (!skip(e.target)) x = e.clientX; };
    const move = (e: PointerEvent) => { if (x !== null) { rot.current += (e.clientX - x) * 0.008; x = e.clientX; } };
    const up = () => { x = null; };
    addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up);
    return () => { removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); };
  }, []);
  return rot;
}
