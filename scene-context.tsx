"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { PartId } from "@/lib/anatomy";
export type Mode = "off" | "tooth" | "jaw";
export type Focus = { cam: [number, number, number]; look: [number, number, number] } | null;
export type ToothSel = { index: number; kind: string; side: string; pos: [number, number, number] } | null;
type Ctx = { mode: Mode; setMode: (m: Mode) => void; part: PartId | null; setPart: (p: PartId | null) => void; focus: Focus; setFocus: (f: Focus) => void; single: boolean; setSingle: (v: boolean) => void; tooth: ToothSel; setTooth: (t: ToothSel) => void };
const C = createContext<Ctx | null>(null);
export const useScene = () => { const c = useContext(C); if (!c) throw new Error("SceneProvider missing"); return c; };
export function SceneProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>("tooth");
  const [part, setPart] = useState<PartId | null>(null);
  const [focus, setFocus] = useState<Focus>(null);
  const [single, setSingle] = useState(false);
  const [tooth, setTooth] = useState<ToothSel>(null);
  useEffect(() => { setFocus(null); setSingle(false); }, [mode]);
  const v = useMemo(() => ({ mode, setMode, part, setPart, focus, setFocus, single, setSingle, tooth, setTooth }), [mode, part, focus, single, tooth]);
  return <C.Provider value={v}>{children}</C.Provider>;
}
