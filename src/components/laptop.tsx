"use client";

import { useRef, useState } from "react";
import { useProgress } from "@/lib/use-progress";

const jobs = [
  { name: "Cable", granule: "#e3261f", text: "Insulation and sheathing grades are extruded around the conductors." },
  { name: "Pipe", granule: "#f4f6fa", text: "Rigid grades leave a ring-shaped die and cool into straight, stiff pipe." },
  { name: "Hose", granule: "#ffc21a", text: "Flexible grades stay soft after cooling, so the finished tube bends and coils." },
];

/** Product length in drawing units, and how far a finished piece travels to leave the screen. */
const LENGTH = 480;
const EXIT = 640;

const pile = Array.from({ length: 84 }, (_, i) => ({
  x: 116 + (i % 12) * 17 + ((i * 7) % 9),
  y: 92 + Math.floor(i / 12) * 17 + ((i * 5) % 7),
  turn: (i * 47) % 90,
}));

const hose = "M430 330H720A200 110 0 0 1 720 550A165 89 0 0 1 720 372A128 69 0 0 1 720 510A92 49 0 0 1 720 412";

/** A horizontal cylinder with its cut face towards the right. */
function Rod({ from, to, y, r, fill, face }: { from: number; to: number; y: number; r: number; fill: string; face: string }) {
  const w = Math.round(r * 0.32);
  const d = `M${from} ${y - r}H${to}A${w} ${r} 0 0 1 ${to} ${y + r}H${from}A${w} ${r} 0 0 1 ${from} ${y - r}`;
  return (
    <>
      <path d={d} fill={fill} />
      <path d={d} fill="url(#lap-round)" />
      <ellipse cx={to} cy={y} rx={w} ry={r} fill={face} />
    </>
  );
}

/** Extruder on the laptop screen. --made and --x come from scroll; see .laptop in sections.css. */
function Extruder({ job }: { job: number }) {
  const { granule } = jobs[job];
  return (
    <svg viewBox="0 0 1000 625" role="img" aria-label="An extruder turning PVC granules into cable, then pipe, then hose">
      <defs>
        <linearGradient id="lap-round" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".3" />
          <stop offset=".26" stopColor="#fff" stopOpacity=".5" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".5" />
        </linearGradient>
        <clipPath id="lap-out"><path d="M430 0h570v625H430z" /></clipPath>
        <clipPath id="lap-hopper"><path d="M112 84h216v60l-72 92h-72l-72-92z" /></clipPath>
        <clipPath id="lap-barrel"><rect x="124" y="294" width="272" height="72" rx="6" /></clipPath>
        <pattern id="lap-flight" width="40" height="72" patternUnits="userSpaceOnUse" y="294"><path d="M0 72 22 0h14L14 72z" fill="#a9b3c1" /></pattern>
      </defs>

      <path d="M0 0h1000v625H0z" fill="#071a3d" />
      <path d="M0 452h1000v173H0z" fill="#10295a" />

      {/* Finished product, leaving the die */}
      <g clipPath="url(#lap-out)">
        {job < 2 && (
          <g fill="#59616d">
            <path d="M556 400h16v110h-16zM736 400h16v110h-16z" />
            <rect x="534" y="396" width="60" height="16" rx="8" fill="#a9b3c1" />
            <rect x="714" y="396" width="60" height="16" rx="8" fill="#a9b3c1" />
          </g>
        )}
        {job === 0 && (
          <g className="extrudate">
            {[[304, "#2f7bff"], [354, "#f4f6fa"], [330, "#ffc21a"]].map(([y, fill], i) => (
              <g key={y}>
                <Rod from={760} to={900 + i * 8} y={+y} r={9} fill="#d9803c" face="#f3b27c" />
                <Rod from={740} to={846 + i * 8} y={+y} r={19} fill={String(fill)} face={String(fill)} />
              </g>
            ))}
            <path d="M430 264H756A20 66 0 0 0 756 396H430A20 66 0 0 1 430 264" fill={granule} />
            <path d="M430 264H756A20 66 0 0 0 756 396H430A20 66 0 0 1 430 264" fill="url(#lap-round)" />
          </g>
        )}
        {job === 1 && (
          <g className="extrudate">
            <Rod from={430} to={880} y={330} r={66} fill="#e8ecf3" face="#fff" />
            <ellipse cx="880" cy="330" rx="15" ry="51" fill="#33415f" />
          </g>
        )}
        {job === 2 && (
          <g fill="none" strokeLinecap="round">
            <path className="coil" pathLength="1" d={hose} stroke="#a87400" strokeWidth="36" />
            <path className="coil" pathLength="1" d={hose} stroke={granule} strokeWidth="26" />
            <path className="coil" pathLength="1" d={hose} stroke="#ffe9a8" strokeWidth="6" />
          </g>
        )}
      </g>

      {/* Hopper */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} className="drop" x={190 + ((i * 23) % 60)} y="-14" width="13" height="11" rx="3" fill={granule} style={{ animationDelay: `${-i * 0.18}s` }} />
      ))}
      <path d="M100 72h240v76l-74 98h-92l-74-98z" fill="#33415f" />
      <g clipPath="url(#lap-hopper)">
        <g className="pile" fill={granule} stroke="#071a3d" strokeWidth="1.5">
          {pile.map((g, i) => <rect key={i} x={g.x} y={g.y} width="17" height="14" rx="4" transform={`rotate(${g.turn} ${g.x + 8} ${g.y + 7})`} />)}
        </g>
      </g>
      <path d="M90 62h260v14H90z" fill="#a9b3c1" />

      {/* Barrel, drive and die */}
      <path d="M150 370h26v142h-26zM340 370h26v142h-26z" fill="#59616d" />
      <path d="M174 240h92v46h-92z" fill="#79828f" />
      <rect x="110" y="280" width="300" height="100" rx="12" fill="#79828f" />
      <rect x="124" y="294" width="272" height="72" rx="6" fill="#17191d" />
      <g clipPath="url(#lap-barrel)">
        <rect x="124" y="294" width="272" height="72" fill={granule} opacity=".85" />
        <rect className="screw" x="84" y="294" width="352" height="72" fill="url(#lap-flight)" />
        <rect x="124" y="324" width="272" height="12" fill="#59616d" />
      </g>
      <rect x="24" y="262" width="98" height="250" rx="12" fill="#0b55c9" />
      <path d="M44 292h58M44 312h58M44 332h58" stroke="#8fb8f7" strokeWidth="6" strokeLinecap="round" />
      <path d="M404 268l34-14v152l-34-14z" fill="#a9b3c1" />
      <rect x="430" y="248" width="20" height="164" rx="5" fill="#d5dce7" />
    </svg>
  );
}

/** Pinned scene: a laptop opens, then scrolling makes one product after another on its screen. */
export function Laptop() {
  const root = useRef<HTMLElement>(null);
  const laptop = useRef<HTMLDivElement>(null);
  const [job, setJob] = useState(0);

  // The lid is fully open by the time the section pins.
  useProgress(laptop, "passing", (p) => laptop.current!.style.setProperty("--open", String(Math.min(1, p / 0.75))));

  useProgress(root, "pinned", (p) => {
    const now = Math.min(jobs.length - 1, Math.floor(p * jobs.length));
    const t = p * jobs.length - now;
    const made = Math.min(1, t / 0.7);
    const leaving = now < jobs.length - 1 ? Math.max(0, (t - 0.8) / 0.2) : 0;
    const style = root.current!.style;
    style.setProperty("--made", String(made));
    style.setProperty("--x", String((made - 1) * LENGTH + leaving * EXIT));
    setJob(now);
  });

  return (
    <section ref={root} className="making" id="making">
      <div className="making-stage">
        <div className="wrap">
          <div className="making-text">
            <h2 data-title>From our granules to your product</h2>
            <ol>
              {jobs.map((j, i) => (
                <li key={j.name} className={i === job ? "on" : i < job ? "done" : undefined}>
                  <i aria-hidden="true"><b /></i>
                  <h3>{j.name}</h3>
                  <p>{j.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div ref={laptop} className="laptop">
            <div className="laptop-lid"><Extruder job={job} /></div>
            <div className="laptop-base" />
          </div>
        </div>
      </div>
    </section>
  );
}
