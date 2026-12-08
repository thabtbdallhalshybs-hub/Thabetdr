"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Points } from "three";
import { useIsMobile, useReducedMotion } from "@/lib/hooks";
export default function Particles() {
  const mobile = useIsMobile(), reduced = useReducedMotion(), ref = useRef<Points>(null);
  const arr = useMemo(() => Float32Array.from({ length: (mobile ? 90 : 260) * 3 }, () => (Math.random() - 0.5) * 16), [mobile]);
  useFrame((_, dt) => { if (ref.current && !reduced) ref.current.rotation.y += dt * 0.04; });
  return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" args={[arr, 3]} /></bufferGeometry><pointsMaterial color="#8ff0dc" size={0.03} transparent opacity={0.6} depthWrite={false} /></points>;
}
