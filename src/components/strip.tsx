"use client";

import { type CSSProperties, useRef, useState } from "react";
import { products } from "@/lib/site";
import { useProgress } from "@/lib/use-progress";

const cable = products.find((p) => p.slug === "pvc-cable-compound")!;
/** One step per layer. Text comes from the cable grades in site.ts. */
const steps = ["Sheathing", "Coloured", "Insulation"].map((name) => cable.grades.find((g) => g.name === name)!);

/** Back to front. `side` is the way each core swings when the cable opens. */
const cores = [
  { y: 160, side: -1, fill: "#e3261f", dark: "#7d1410" },
  { y: 260, side: 1, fill: "#0b55c9", dark: "#062f70" },
  { y: 210, side: 0, fill: "#ffc21a", dark: "#8d6700" },
];

/** A hollow layer: `back` is the far lip of its mouth, `front` the body that hides what is inside. */
const lip = (x: number, y: number, r: number) => <ellipse cx={x} cy={y} rx={r * 0.3} ry={r} />;
const body = (x: number, y: number, r: number) => `M-1500 ${y - r}H${x}A${r * 0.3} ${r} 0 0 0 ${x} ${y + r}H-1500z`;

function Cable() {
  return (
    <svg viewBox="0 0 900 420" role="img" aria-label="A three-core cable being stripped: black sheath, coloured insulation, then copper">
      <defs>
        <linearGradient id="strip-round" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".25" />
          <stop offset=".24" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".5" />
        </linearGradient>
      </defs>
      <g className="strip-sheath" fill="#3b4048">{lip(330, 210, 122)}</g>
      {cores.map((c) => (
        <g key={c.y} className="strip-core" style={{ transformOrigin: `330px ${c.y}px`, "--side": c.side } as CSSProperties}>
          <g className="strip-insulation" fill={c.dark}>{lip(640, c.y, 44)}</g>
          <path d={`M300 ${c.y - 27}H850a8 27 0 0 1 0 54H300z`} fill="#d9803c" />
          <path d={`M300 ${c.y - 14}H856M300 ${c.y}H858M300 ${c.y + 14}H856`} stroke="#9c5220" strokeWidth="2.500" />
          <path d={`M300 ${c.y - 27}H850a8 27 0 0 1 0 54H300z`} fill="url(#strip-round)" />
          <g className="strip-insulation">
            <path d={body(640, c.y, 44)} fill={c.fill} />
            <path d={body(640, c.y, 44)} fill="url(#strip-round)" />
          </g>
        </g>
      ))}
      <g className="strip-sheath">
        <path d={body(330, 210, 122)} fill="#17191d" />
        <path d={body(330, 210, 122)} fill="url(#strip-round)" />
      </g>
    </svg>
  );
}

const between = (p: number, from: number, to: number) => String(Math.min(1, Math.max(0, (p - from) / (to - from))));

/** Pinned scene: scrolling strips a cable layer by layer and names the compound in each. */
export function Strip() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useProgress(root, "pinned", (p) => {
    const style = root.current!.style;
    style.setProperty("--sheath", between(p, 0.04, 0.34));
    style.setProperty("--fan", between(p, 0.38, 0.62));
    style.setProperty("--bare", between(p, 0.68, 0.92));
    setStep(p < 0.36 ? 0 : p < 0.66 ? 1 : 2);
  });

  return (
    <section ref={root} className="strip" id="inside">
      <div className="strip-stage">
        <div className="strip-view"><Cable /></div>
        <div className="strip-text">
          <h2 data-title>Strip a cable, find our compound</h2>
          <ol>
            {steps.map((s, i) => (
              <li key={s.name} className={i === step ? "on" : i < step ? "past" : undefined}>
                <h3>{s.name} grade</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <a className="btn blue" href="#contact" data-product={cable.name}>Ask for a price</a>
        </div>
      </div>
    </section>
  );
}
