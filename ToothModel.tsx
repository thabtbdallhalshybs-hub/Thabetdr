"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { canalGeo, crownGeo, rootGeo } from "@/lib/geometry";
import { useDragRotation, useReducedMotion } from "@/lib/hooks";
import { useScene } from "../scene-context";
import type { PartId } from "@/lib/anatomy";
import { PartMaterial } from "./Part";

export default function ToothModel() {
  const g = useRef<Group>(null), spin = useRef(0), drag = useDragRotation();
  const reduced = useReducedMotion(), { setPart } = useScene();
  const canals = useMemo(() => [-0.42, 0.42].map(canalGeo), []);
  useFrame((_, dt) => {
    if (!g.current) return;
    if (!reduced) spin.current += dt * 0.25;
    g.current.rotation.y = spin.current + drag.current;
    g.current.position.y = 0.4 + (reduced ? 0 : Math.sin(spin.current * 3) * 0.05);
  });
  const pick = (id: PartId) => (e: { stopPropagation: () => void }) => { e.stopPropagation(); setPart(id); };
  return (
    <group ref={g}>
      <mesh geometry={crownGeo} onClick={pick("enamel")}><PartMaterial id="enamel" color="#f3f8f6" opacity={0.45} roughness={0.15} /></mesh>
      <mesh geometry={crownGeo} scale={[0.8, 0.82, 0.8]} position={[0, 0.02, 0]} onClick={pick("dentin")}><PartMaterial id="dentin" color="#e8d9b5" /></mesh>
      <mesh position={[0, 0.3, 0]} scale={[1, 1.2, 1]} onClick={pick("pulp")}><sphereGeometry args={[0.38, 24, 20]} /><PartMaterial id="pulp" color="#e0556b" roughness={0.6} /></mesh>
      {[-0.42, 0.42].map((x) => <mesh key={x} geometry={rootGeo} position={[x, 0, 0]} onClick={pick("root")}><PartMaterial id="root" color="#e6d6ae" /></mesh>)}
      {canals.map((geo, i) => <mesh key={i} geometry={geo} onClick={pick("canal")}><PartMaterial id="canal" color="#c23a52" /></mesh>)}
    </group>
  );
}
