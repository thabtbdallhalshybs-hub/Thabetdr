"use client";
import { useScene } from "../scene-context";
import type { PartId } from "@/lib/anatomy";
export function PartMaterial({ id, color, opacity = 1, roughness = 0.3 }: { id: PartId; color: string; opacity?: number; roughness?: number }) {
  const { part } = useScene();
  const on = part === id, dim = !!part && !on;
  return <meshPhysicalMaterial color={color} roughness={roughness} clearcoat={0.8} clearcoatRoughness={0.2}
    transparent={opacity < 1 || dim} opacity={dim ? (id === "enamel" ? 0.12 : 0.35) : opacity}
    emissive={on ? "#14b8a6" : "#000000"} emissiveIntensity={on ? 0.9 : 0} />;
}
