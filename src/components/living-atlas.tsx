"use client";

import Image from "next/image";
import { PointerEvent, WheelEvent, useRef, useState } from "react";

type Camera = { x: number; y: number; scale: number };

const regions = [
  { id: "jogos", name: "Planícies dos Jogos Nhai", x: 48, y: 42, note: "Estepe continental, vento e assentamentos raros." },
  { id: "thousand", name: "Thousand Islands", x: 65, y: 25, note: "Arquipélago frio moldado por marés e ventos." },
  { id: "mossovy", name: "Mossovy", x: 86, y: 34, note: "Florestas frias no limite setentrional conhecido." },
  { id: "yi-ti", name: "Yi Ti", x: 50, y: 61, note: "Rios, agricultura e uma civilização urbana antiquíssima." },
  { id: "grey-waste", name: "Grey Waste", x: 88, y: 47, note: "Terras áridas para além das fronteiras orientais." },
  { id: "shadow", name: "Shadow Lands", x: 82, y: 72, note: "Relevo mineral, rios escuros e geografia de transição." },
  { id: "ulthos", name: "Ulthos", x: 82, y: 96, note: "A carta revela apenas a borda do continente desconhecido." },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function LivingAtlas() {
  const [camera, setCamera] = useState<Camera>({ x: 0, y: 0, scale: 1 });
  const [selectedId, setSelectedId] = useState("yi-ti");
  const drag = useRef({ active: false, x: 0, y: 0 });
  const selected = regions.find((region) => region.id === selectedId)!;

  function zoom(direction: 1 | -1) {
    setCamera((current) => ({ ...current, scale: clamp(current.scale * (direction > 0 ? 1.28 : 0.78), 1, 5) }));
  }

  function onWheel(event: WheelEvent<HTMLElement>) {
    event.preventDefault();
    zoom(event.deltaY < 0 ? 1 : -1);
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("button")) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { active: true, x: event.clientX, y: event.clientY };
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (!drag.current.active || camera.scale === 1) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    drag.current = { active: true, x: event.clientX, y: event.clientY };
    const limitX = 240 * camera.scale;
    const limitY = 360 * camera.scale;
    setCamera((current) => ({ ...current, x: clamp(current.x + dx, -limitX, limitX), y: clamp(current.y + dy, -limitY, limitY) }));
  }

  function resetCamera() {
    setCamera({ x: 0, y: 0, scale: 1 });
  }

  return (
    <main
      className="atlas-shell"
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => (drag.current.active = false)}
      onPointerCancel={() => (drag.current.active = false)}
    >
      <div className="museum-light" aria-hidden="true" />

      <header className="atlas-heading">
        <p>Planetos Trail · estudo cartográfico 01</p>
        <h1>O Oriente<br />em relevo</h1>
        <span>maquete do mundo conhecido</span>
      </header>

      <section className="map-stage" aria-label="Maquete cartográfica do extremo oriental de Planetos">
        <div className="map-camera" style={{ transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.scale})` }}>
          <div className="map-object">
            <Image
              src="/atlas/the-east-maquette-v1.png"
              alt="Maquete cartográfica em relevo de Yi Ti, Jogos Nhai, Mossovy, Shadow Lands e Ulthos"
              fill
              priority
              unoptimized
              sizes="(max-width: 800px) 100vw, 72vw"
              draggable={false}
            />
            <div className={`atlas-labels ${camera.scale > 2.2 ? "is-close" : ""}`}>
              {regions.map((region) => (
                <button
                  key={region.id}
                  className={selectedId === region.id ? "is-selected" : ""}
                  style={{ left: `${region.x}%`, top: `${region.y}%` }}
                  onClick={() => setSelectedId(region.id)}
                >
                  {region.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <aside className="field-note">
        <small>Leitura do território</small>
        <h2>{selected.name}</h2>
        <p>{selected.note}</p>
        <div><i /> geografia preservada <i /> arquitetura ainda em estudo</div>
      </aside>

      <nav className="camera-controls" aria-label="Controles da maquete">
        <button onClick={() => zoom(-1)} aria-label="Afastar">−</button>
        <span>{Math.round(camera.scale * 100)}%</span>
        <button onClick={() => zoom(1)} aria-label="Aproximar">+</button>
        <button className="reset" onClick={resetCamera}>visão geral</button>
      </nav>

      <p className="scale-note">arraste para percorrer · use a roda para descobrir o relevo</p>
    </main>
  );
}
