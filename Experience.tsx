"use client";
import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useScene } from "./scene-context";
const Canvas3D = dynamic(() => import("./three/ExperienceCanvas"), { ssr: false });

// يغيّر المشهد حسب القسم الظاهر دون التحكم بالتمرير نفسه
export default function Experience() {
  const { setMode } = useScene();
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const s = (e.target as HTMLElement).dataset.scene;
      setMode(s === "tooth" || s === "jaw" ? s : "off");
    }), { threshold: 0.45 });
    document.querySelectorAll("[data-scene]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [setMode]);
  return <Canvas3D />;
}
