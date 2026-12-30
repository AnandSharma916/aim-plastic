"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const messages = [
  "Special pricing on bulk and wholesale orders",
  "Cable compound from 100 kg minimum order",
  "Lead-free and FRLS grades, made in Delhi",
  "Delivery in 7 to 10 days, depending on grade",
];

/** Announcement strip above the header. Messages change every few seconds, and wait while pointed at. */
export function Announce() {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (held || closed || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 4000);
    return () => clearInterval(timer);
  }, [held, closed]);

  if (closed) return null;
  return (
    <aside className="announce" aria-label="Announcements" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <div className="wrap">
        <a className="announce-call" href={`tel:${site.phone}`}>{site.phoneLabel}</a>
        <p>
          <span key={index}>{messages[index]}</span>
          <a href="#contact">Get a price</a>
        </p>
        <button type="button" aria-label="Close announcements" onClick={() => setClosed(true)}>
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
      </div>
    </aside>
  );
}
