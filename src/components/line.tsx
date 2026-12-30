"use client";

import { useRef, useState } from "react";
import { useProgress } from "@/lib/use-progress";

const steps = [
  { name: "Dosing", text: "PVC resin, plasticisers, stabilisers and additives are measured to the recipe." },
  { name: "Twin-screw mixing", text: "Heat and shear blend the ingredients into one even melt." },
  { name: "Cooling and cutting", text: "The melt is cooled and cut into uniform granules." },
  { name: "Testing and packing", text: "Material is tested, then packed with clear labelling." },
];

const feeds = ["#ffffff", "#ffc21a", "#2f7bff", "#e3261f"];
const bag = (x: number, y: number) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
    <rect width="96" height="42" rx="12" fill="#fff" />
    <path d="M30 13h36v16H30z" fill="#0b55c9" />
  </g>
);

/** The whole plant in one long drawing. Machines loop in CSS; see .plant in sections.css. */
function Plant() {
  return (
    <svg className="plant" viewBox="0 0 2600 380" role="img" aria-label="Compounding line: dosing hoppers, twin-screw extruder, cooling bath, cutter, test bench and packed bags">
      <defs>
        <clipPath id="barrel"><rect x="580" y="200" width="660" height="60" rx="6" /></clipPath>
        <pattern id="flight" width="40" height="60" patternUnits="userSpaceOnUse" y="200"><path d="M0 60 22 0h14L14 60z" fill="#ffc21a" /></pattern>
        <linearGradient id="heat"><stop offset="0" stopColor="#17191d" /><stop offset="1" stopColor="#b3201b" /></linearGradient>
      </defs>
      <path d="M0 342h2600" stroke="#2c4270" strokeWidth="4" />

      {/* Dosing hoppers over a belt */}
      {feeds.map((c, i) => (
        <g key={c} transform={`translate(${60 + i * 118} 0)`}>
          {[0, 1, 2, 3].map((k) => <circle key={k} className="feed" cx={43 + (k % 2) * 12} cy="80" r="6" fill={c} style={{ animationDelay: `${-k * 0.22 - i * 0.1}s` }} />)}
          <path d="M0 8h98v42L62 88H36L0 50z" fill="#59616d" />
          <path d="M8 20h82v28L60 80H38L8 48z" fill={c} />
        </g>
      ))}
      <rect x="50" y="130" width="570" height="16" rx="8" fill="#79828f" />
      <path className="belt" d="M58 138h554" stroke="#17191d" strokeWidth="4" />
      <path d="M90 146h14v196H90zM400 146h14v196h-14z" fill="#3b4048" />

      {/* Extruder */}
      <path d="M596 152h124l-34 36v14h-56v-14z" fill="#59616d" />
      <path d="M640 260h36v82h-36zM1130 260h36v82h-36z" fill="#3b4048" />
      <rect x="470" y="180" width="100" height="162" rx="10" fill="#0b55c9" />
      <path d="M490 204h60M490 222h60M490 240h60" stroke="#6ea3f5" strokeWidth="6" />
      <rect x="566" y="190" width="688" height="80" rx="10" fill="#79828f" />
      <rect x="580" y="200" width="660" height="60" rx="6" fill="url(#heat)" />
      <g clipPath="url(#barrel)">
        <rect className="screw" x="540" y="200" width="740" height="60" fill="url(#flight)" />
        <rect x="580" y="226" width="660" height="8" fill="#a87400" />
      </g>
      {[760, 880, 1000, 1120].map((x) => <rect key={x} x={x} y="182" width="20" height="96" rx="5" fill="#a9b3c1" />)}
      <path d="M1254 200l48 20v20l-48 20z" fill="#59616d" />

      {/* Strand through the cooling bath */}
      <path d="M1356 250h432l-14 74h-404z" fill="#2f7bff" opacity=".45" />
      <path d="M1302 230c60 0 50 56 110 56h320c60 0 50-56 118-56" fill="none" stroke="#e3261f" strokeWidth="14" />
      <path className="strand" d="M1302 227c60 0 50 56 110 56h320c60 0 50-56 118-56" fill="none" stroke="#ff9c95" strokeWidth="4" />
      <path d="M1340 240h16l18 80h396l18-80h16l-22 96h-420z" fill="#a9b3c1" />

      {/* Cutter */}
      <rect x="1850" y="160" width="150" height="182" rx="12" fill="#0b55c9" />
      <circle cx="1925" cy="230" r="54" fill="#17191d" />
      <g className="blade"><path d="M1925 182l11 48-11 48-11-48zM1877 230l48-11 48 11-48 11z" fill="#fff" /></g>
      <path d="M2000 214h54l26 28v16h-18l-18-22h-44z" fill="#59616d" />

      {/* Bag being filled */}
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} className="pellet" x={2064 + ((i * 7) % 14)} y="252" width="11" height="9" rx="2" fill="#e3261f" style={{ animationDelay: `${-i * 0.18}s` }} />)}
      <path d="M2026 276c18 8 76 8 94 0l10 64h-114z" fill="#fff" />
      <path d="M2046 302h54v20h-54z" fill="#0b55c9" />

      {/* Test bench */}
      <path d="M2170 252h170v12h-170zM2184 264h10v78h-10zM2316 264h10v78h-10z" fill="#a9b3c1" />
      <rect x="2184" y="176" width="78" height="58" rx="6" fill="#ffc21a" />
      <path className="trace" pathLength="1" d="M2194 222c20 0 18-32 34-34s14 8 26 8" fill="none" stroke="#17191d" strokeWidth="5" strokeLinecap="round" />
      <path d="M2214 234h18v18h-18z" fill="#59616d" />
      <path d="M2280 238h48l-6 14h-36z" fill="#fff" />
      <path d="M2286 238c4-12 32-14 36 0z" fill="#e3261f" />

      {/* Pallet */}
      <path d="M2384 326h206v16h-206z" fill="#b98a4e" />
      {[[2388, 282], [2490, 282], [2388, 238], [2490, 238], [2388, 194], [2490, 194], [2439, 150]].map(([x, y]) => bag(x, y))}
    </svg>
  );
}

/** Pinned scene: scrolling walks the reader along the plant, step by step. */
export function PlantLine() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useProgress(root, "pinned", (p) => {
    const el = track.current!;
    el.style.transform = `translate3d(${-p * (el.scrollWidth - el.parentElement!.clientWidth)}px, 0, 0)`;
    root.current!.style.setProperty("--p", String(p));
    setStep(Math.min(steps.length - 1, Math.floor(p * steps.length)));
  });

  return (
    <section ref={root} className="walk" id="process">
      <div className="walk-stage">
        <div className="wrap"><h2 data-title>From resin to finished granule</h2></div>
        <div className="walk-view"><div ref={track}><Plant /></div></div>
        <div className="wrap">
          <div className="walk-bar" aria-hidden="true"><i /></div>
          <ol>
            {steps.map((s, i) => (
              <li key={s.name} className={i === step ? "on" : undefined}><h3>{s.name}</h3><p>{s.text}</p></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
