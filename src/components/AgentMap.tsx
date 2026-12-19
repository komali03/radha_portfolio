"use client";

import { useState } from "react";
import { agentMap } from "@/content/site";
import { Pip } from "./Pip";

const W = 520;
const H = 460;
const C = { x: 260, y: 236 };
const R = 172;

const nodes = agentMap.agents.map((a, i) => {
  const angle = ((-90 + i * 72) * Math.PI) / 180;
  return { ...a, x: C.x + R * Math.cos(angle), y: C.y + R * Math.sin(angle) };
});

function edgePath(x: number, y: number) {
  // a gentle curve from the supervisor out to the agent
  const mx = (C.x + x) / 2;
  const my = (C.y + y) / 2;
  const dx = y - C.y;
  const dy = -(x - C.x);
  const len = Math.hypot(dx, dy) || 1;
  const bend = 18;
  return `M ${C.x} ${C.y} Q ${mx + (dx / len) * bend} ${my + (dy / len) * bend} ${x} ${y}`;
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function AgentMap() {
  const [active, setActive] = useState<string>(agentMap.supervisor.id);
  const current = active === agentMap.supervisor.id ? agentMap.supervisor : agentMap.agents.find((a) => a.id === active)!;

  return (
    <figure className="relative w-full" aria-labelledby="agent-map-title">
      <div className="relative mx-auto aspect-[520/460] w-full max-w-[560px]">
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          {/* faint orbit */}
          <circle cx={C.x} cy={C.y} r={R} fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 7" />
          {nodes.map((n, i) => {
            const d = edgePath(n.x, n.y);
            const on = active === n.id;
            return (
              <g key={n.id}>
                <path d={d} className="signal-line" style={on ? { stroke: "var(--cobalt)", strokeWidth: 2 } : undefined} />
                <path d={d} className="signal-pulse" style={{ animationDelay: `${i * 0.56}s` }} />
              </g>
            );
          })}
        </svg>

        {/* Pip, the helper drone */}
        <div className="map-enter absolute" style={{ left: "77%", top: "-1%", width: "16%", animationDelay: "900ms" }}>
          <Pip className="h-auto w-full" />
        </div>

        {/* Supervisor */}
        <button
          type="button"
          onMouseEnter={() => setActive(agentMap.supervisor.id)}
          onFocus={() => setActive(agentMap.supervisor.id)}
          onClick={() => setActive(agentMap.supervisor.id)}
          aria-pressed={active === agentMap.supervisor.id}
          className="map-node map-enter absolute grid size-[26%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-bg shadow-card"
          style={{ left: pct(C.x, W), top: pct(C.y, H), animationDelay: "350ms" }}
        >
          <span className="flex flex-col items-center leading-none">
            <span className="text-[clamp(1rem,0.7rem+1.2vw,1.5rem)] font-bold tracking-tight">KLAV</span>
            <span className="mt-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] opacity-75">supervisor</span>
          </span>
        </button>

        {/* Specialist agents */}
        {nodes.map((n, i) => {
          const on = active === n.id;
          return (
            <button
              key={n.id}
              type="button"
              onMouseEnter={() => setActive(n.id)}
              onFocus={() => setActive(n.id)}
              onClick={() => setActive(n.id)}
              aria-pressed={on}
              className="map-node map-enter absolute min-h-11 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border bg-surface px-3.5 py-2 text-[0.8125rem] font-semibold text-ink shadow-card sm:text-sm"
              data-on={on}
              style={{ left: pct(n.x, W), top: pct(n.y, H), animationDelay: `${480 + i * 70}ms` }}
            >
              <span className="mr-1.5 inline-block size-2 rounded-full bg-mint align-middle" aria-hidden="true" />
              {n.label}
            </button>
          );
        })}
      </div>

      <figcaption className="mt-4 rounded-card border border-line bg-surface p-4 sm:p-5">
        <p id="agent-map-title" className="font-mono text-meta uppercase tracking-[0.1em] text-ink-3">
          {agentMap.title}
        </p>
        <p className="mt-2 min-h-[3.3em] text-[0.9375rem] leading-relaxed text-ink-2" aria-live="polite">
          <strong className="font-semibold text-ink">{current.label}. </strong>
          {current.detail}
        </p>
        <p className="mt-3 text-meta text-orange-ink">{agentMap.footnote}</p>
      </figcaption>
    </figure>
  );
}
