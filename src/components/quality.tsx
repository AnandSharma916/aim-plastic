"use client";

import { useRef } from "react";
import { useProgress } from "@/lib/use-progress";

const groups = [
  {
    name: "Cable compound",
    tests: [
      { name: "Tensile strength", text: "How much pull it takes before it breaks." },
      { name: "Elongation", text: "How far it stretches before it breaks." },
      { name: "Electrical resistivity", text: "How well it keeps current inside the conductor." },
      { name: "Thermal stability", text: "How long it holds up to processing heat." },
    ],
  },
  {
    name: "Flame retardant compound, every batch",
    tests: [
      { name: "Flame retardancy", text: "How it resists the spread of flame." },
      { name: "Smoke density", text: "How much smoke it gives off when it burns." },
    ],
  },
];

/** A test strip pulled by the reader's scroll. --pull runs 0 to 1; see .puller in sections.css. */
function TensileTest() {
  return (
    <svg className="puller" viewBox="0 0 640 660" role="img" aria-label="A PVC test strip being stretched between two grips, with a curve of pull against stretch">
      <defs>
        <pattern id="gauge" width="34" height="31" patternUnits="userSpaceOnUse" y="318"><path d="M0 15h34" stroke="#fff" strokeWidth="3" /></pattern>
      </defs>
      <rect x="20" y="620" width="360" height="30" rx="6" fill="#071a3d" />
      <path d="M50 30h22v590H50zM328 30h22v590h-22z" fill="#a9b7cf" />
      <rect x="30" y="10" width="340" height="32" rx="6" fill="#071a3d" />
      <path className="strip-neck" d="M183 318h34v124h-34z" fill="#0b55c9" />
      <path className="strip-neck" d="M183 318h34v124h-34z" fill="url(#gauge)" />
      <g className="jaw-top">
        <path d="M158 250h84v36c0 20-25 16-25 36h-34c0-20-25-16-25-36z" fill="#0b55c9" />
        <rect x="38" y="192" width="324" height="30" rx="5" fill="#59616d" />
        <path d="M140 216h120v56H140z" fill="#17191d" />
        <path d="M140 232h120M140 244h120M140 256h120" stroke="#59616d" strokeWidth="3" />
      </g>
      <path d="M158 510h84v-36c0-20-25-16-25-36h-34c0 20-25 16-25 36z" fill="#0b55c9" />
      <path d="M140 488h120v56H140z" fill="#17191d" />
      <path d="M140 504h120M140 516h120M140 528h120" stroke="#59616d" strokeWidth="3" />
      <path d="M176 544h48v76h-48z" fill="#59616d" />
      <path d="M430 330v240h200" fill="none" stroke="#071a3d" strokeWidth="4" />
      <path className="curve" pathLength="1" d="M432 568c14-90 26-138 62-152s76-22 124-66" fill="none" stroke="#e3261f" strokeWidth="8" />
      <text x="430" y="314">Pull</text>
      <text x="630" y="602" textAnchor="end">Stretch</text>
    </svg>
  );
}

export function Quality() {
  const view = useRef<HTMLDivElement>(null);
  useProgress(view, "passing", (p) => view.current!.style.setProperty("--pull", String(p)));

  return (
    <section className="quality" id="quality">
      <div className="wrap">
        <div ref={view}><TensileTest /></div>
        <div>
          <h2 data-title>Tested before it leaves the plant</h2>
          {groups.map((g) => (
            <div key={g.name} className="tests">
              <h3>{g.name}</h3>
              <dl data-reveal>
                {g.tests.map((t) => (
                  <div key={t.name}><dt>{t.name}</dt><dd>{t.text}</dd></div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
