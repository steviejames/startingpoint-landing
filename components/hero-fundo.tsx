"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { COBEOptions } from "cobe";

const Globe = dynamic(() => import("@/components/ui/globe").then((m) => m.Globe), { ssr: false });
const Particles = dynamic(() => import("@/components/ui/particles").then((m) => m.Particles), { ssr: false });

// Luanda no centro quando o globo aparece
const GLOBO: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 4.25,
  theta: -1.2,
  dark: 1,
  diffuse: 1.6,
  mapSamples: 22000,
  mapBrightness: 9,
  baseColor: [0.16, 0.24, 0.62],
  markerColor: [0.37, 0.91, 1],
  glowColor: [0.18, 0.36, 1],
  markers: [
    { location: [-8.839, 13.289], size: 0.13 }, // Luanda
    { location: [-12.776, 15.739], size: 0.05 }, // Huambo
    { location: [-12.578, 13.405], size: 0.05 }, // Benguela
    { location: [38.722, -9.139], size: 0.04 }, // Lisboa
    { location: [23.129, 113.264], size: 0.04 }, // Guangzhou
  ],
};
// ecrãs pequenos: menos pontos e menos resolução, para poupar a placa gráfica
const GLOBO_PEQUENO: COBEOptions = { ...GLOBO, devicePixelRatio: 1.5, mapSamples: 12000 };

/* O texto do topo aparece primeiro. As partículas e o globo 3D são pesados,
   por isso só arrancam quando a pessoa mexe na página (ou passados alguns
   segundos), para não atrasarem o primeiro ecrã. */
function useArranque(esperaMs: number) {
  // "pequeno" mede-se no momento do arranque, quando a janela já existe
  const [estado, setEstado] = useState({ ligado: false, pequeno: false });
  useEffect(() => {
    const ligar = () => setEstado({ ligado: true, pequeno: window.innerWidth < 768 });
    const eventos = ["pointerdown", "pointermove", "touchstart", "scroll", "keydown"] as const;
    eventos.forEach((e) => window.addEventListener(e, ligar, { once: true, passive: true }));
    const t = setTimeout(ligar, esperaMs);
    return () => {
      clearTimeout(t);
      eventos.forEach((e) => window.removeEventListener(e, ligar));
    };
  }, [esperaMs]);
  return estado;
}

export function HeroParticulas() {
  const { ligado, pequeno } = useArranque(5000);
  if (!ligado) return null;
  return <Particles className="absolute inset-0" quantity={pequeno ? 60 : 140} ease={70} color="#9db4ff" refresh />;
}

export function HeroGlobo() {
  const { ligado, pequeno } = useArranque(6000);
  return (
    <div className="absolute left-1/2 top-[-4%] aspect-square w-[min(1000px,170vw)] -translate-x-1/2">
      {/* horizonte desenhado em CSS: está lá desde o primeiro instante */}
      <div
        aria-hidden
        className="absolute inset-[10%] rounded-full bg-[#04060f] shadow-[0_0_60px_8px_rgb(47_91_255/0.55),inset_0_0_90px_10px_rgb(47_91_255/0.28)] ring-1 ring-eletrico/60"
      />
      {ligado && <Globe config={pequeno ? GLOBO_PEQUENO : GLOBO} className="max-w-none" />}
    </div>
  );
}
