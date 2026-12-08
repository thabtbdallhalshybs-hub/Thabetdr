"use client";
import { useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useIsMobile } from "@/lib/hooks";
import { useScene } from "../scene-context";
import CameraController from "./CameraController";
import JawModel from "./JawModel";
import Particles from "./Particles";
import ToothModel from "./ToothModel";

const hasWebGL = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } };

export default function ExperienceCanvas() {
  const { mode } = useScene(), mobile = useIsMobile(), [seenJaw, setSeen] = useState(false);
  const ok = useMemo(hasWebGL, []);
  useEffect(() => { if (mode === "jaw") setSeen(true); }, [mode]); // الفك يُحمَّل عند الحاجة فقط
  useEffect(() => { if (!ok) document.documentElement.classList.add("nogl"); }, [ok]);
  if (!ok) return null;
  return (
    <div className={"gl" + (mode !== "off" ? " on" : "")} aria-hidden="true">
      <Canvas dpr={[1, mobile ? 1.5 : 2]} camera={{ fov: 40, position: [0, 0.4, 7], near: 0.1, far: 60 }}
        gl={{ antialias: !mobile, alpha: true, powerPreference: "high-performance" }}
        frameloop={mode === "off" ? "never" : "always"} eventSource={document.body} eventPrefix="client">
        <hemisphereLight args={["#cfeeea", "#0a2a3f", 2.2]} />
        <directionalLight position={[4, 6, 6]} intensity={3.2} />
        <pointLight position={[-5, 2, -3]} intensity={30} color="#14b8a6" />
        <CameraController /><Particles />
        {mode === "tooth" && <ToothModel />}
        {(mode === "jaw" || seenJaw) && <group visible={mode === "jaw"}><JawModel /></group>}
      </Canvas>
    </div>
  );
}
