"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { crownGeo, crownGeoLow, rootGeo, rootGeoLow } from "@/lib/geometry";
import { kindOf } from "@/lib/anatomy";
import { useDragRotation, useIsMobile, useReducedMotion } from "@/lib/hooks";
import { useScene } from "../scene-context";

type T = { i: number; side: 1 | -1; a: number; x: number; z: number; kind: string; w: number };
const OFFSET_Y = 0.8, JAW_Z = -1.3;

export default function JawModel() {
  const g = useRef<THREE.Group>(null), drag = useDragRotation(), t0 = useRef(0);
  const reduced = useReducedMotion(), mobile = useIsMobile(), { tooth, setTooth } = useScene();
  const crown = mobile ? crownGeoLow : crownGeo, root = mobile ? rootGeoLow : rootGeo;
  const teeth = useMemo(() => {
    const out: T[] = []; let n = 0;
    ([1, -1] as const).forEach((side) => { for (let i = -6.5; i <= 6.5; i++) {
      const a = i * 0.19, [kind, w] = kindOf(Math.abs(i) - 0.5);
      out.push({ i: n++, side, a, x: 3.3 * Math.sin(a), z: 2.6 * Math.cos(a), kind, w });
    } });
    return out;
  }, []);
  const gum = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 21 }, (_, k) => { const a = -1.3 + k * 0.13; return new THREE.Vector3(3.3 * Math.sin(a), -0.5, 2.6 * Math.cos(a)); })), 40, 0.3, 10), []);
  useFrame((_, dt) => { if (!g.current) return; if (!reduced) t0.current += dt; g.current.rotation.y = drag.current * 0.8 + (reduced ? 0 : Math.sin(t0.current * 0.8) * 0.08); });
  const select = (t: T) => (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    const upper = t.side === 1;
    setTooth({ index: t.i, kind: t.kind, side: upper ? "العلوي" : "السفلي", pos: [upper ? -t.x : t.x, upper ? OFFSET_Y : -OFFSET_Y, t.z + JAW_Z] });
  };
  return (
    <group ref={g} position={[0, 0, JAW_Z]}>
      {([1, -1] as const).map((side) => (
        // الفك العلوي مقلوب حول z ليكون التاج نحو سطح الإطباق والجذر للأعلى
        <group key={side} position={[0, side * OFFSET_Y, 0]} rotation={[0, 0, side === 1 ? Math.PI : 0]}>
          <mesh geometry={gum}><meshStandardMaterial color="#c96a7a" roughness={0.7} /></mesh>
          {teeth.filter((t) => t.side === side).map((t) => (
            <group key={t.i} position={[t.x, 0, t.z]} rotation={[0, t.a, 0]}>
              <mesh geometry={root} scale={[t.w * 0.9, 0.5, t.w * 0.8]} position={[0, -0.1, 0]}><meshStandardMaterial color="#e2d3ac" roughness={0.5} /></mesh>
              <mesh geometry={crown} scale={[t.w * 0.75, 0.62, t.w * 0.6]} onClick={select(t)}>
                <meshPhysicalMaterial color="#f1f5f2" roughness={0.25} clearcoat={0.8} emissive={tooth?.index === t.i ? "#14b8a6" : "#000"} emissiveIntensity={tooth?.index === t.i ? 0.8 : 0} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}
