// Fundo shader do hero (substitui a topografia; o nome do ficheiro e o export mantêm-se).
import React, { useEffect, useRef } from "react";
import { MeshGradient } from "@paper-design/shaders-react";

const BASE = ["#0a192f", "#0e2240", "#173554", "#f1903f", "#0a192f"];
const LIGHT = ["#0a192f", "#173554", "#f8b878", "#e8d9c0"];
const FILL = { position: "absolute", inset: 0, width: "100%", height: "100%" };

export default function HeroShader({ className = "", style, onReady }) {
  const ready = useRef(onReady);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    ready.current?.();
  }, []);

  return (
    <div className={className} style={{ ...FILL, ...style }} aria-hidden="true">
      <MeshGradient
        style={FILL}
        colors={BASE}
        distortion={0.8}
        swirl={0.2}
        speed={still ? 0 : 0.3}
        maxPixelCount={1920 * 1080}
      />
      <MeshGradient
        style={{ ...FILL, opacity: 0.25, mixBlendMode: "screen" }}
        colors={LIGHT}
        distortion={1}
        swirl={0.6}
        speed={still ? 0 : 0.2}
        maxPixelCount={1280 * 720}
      />
    </div>
  );
}
