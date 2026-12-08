"use client";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useIsMobile, useReducedMotion } from "@/lib/hooks";
import { useScene } from "../scene-context";

export default function CameraController() {
  const { mode, focus, single, tooth } = useScene(), reduced = useReducedMotion(), mobile = useIsMobile();
  const look = useRef(new THREE.Vector3()), gp = useRef(new THREE.Vector3()), gl = useRef(new THREE.Vector3());
  useFrame((s, dt) => {
    const wide = s.size.width >= 900;
    if (mode === "jaw" && single && tooth) {
      const [x, y, z] = tooth.pos; gp.current.set(x * 1.4, y + (y > 0 ? 0.4 : -0.4), z + 2.6); gl.current.set(x, y, z);
    } else if (mode === "jaw" && focus) { gp.current.set(...focus.cam); gl.current.set(...focus.look); }
    else if (mode === "jaw") { gp.current.set(0, 1.8, 9.5); gl.current.set(wide ? 2.2 : 0, 0, 0); }
    else { gp.current.set(wide ? 3.2 : 0, 0.6, wide ? 7.5 : 9); gl.current.set(wide ? 2.4 : 0, 0.2, 0); }
    if (!reduced && !mobile) gp.current.x += s.pointer.x * 0.3; // استجابة ناعمة للمؤشر على الحاسوب فقط
    const k = reduced ? 1 : 1 - Math.exp(-dt * 4);
    s.camera.position.lerp(gp.current, k); look.current.lerp(gl.current, k); s.camera.lookAt(look.current);
  });
  return null;
}
