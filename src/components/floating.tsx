"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";

/** Fixed shortcuts: back to top (with reading progress), call and WhatsApp. */
export function Floating() {
  const root = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      const length = document.documentElement.scrollHeight - innerHeight;
      root.current?.style.setProperty("--read", String(length > 0 ? scrollY / length : 0));
      setScrolled(scrollY > innerHeight * 0.8);
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);

  return (
    <div ref={root} className="float">
      <button type="button" className={scrolled ? "up on" : "up"} inert={!scrolled} aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: "smooth" })}>
        <svg className="read-ring" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="25.500" pathLength="1" /></svg>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7" /></svg>
      </button>
      <a className="ring-us" href={`tel:${site.phone}`} aria-label={`Call ${site.phoneLabel}`}>
        <b aria-hidden="true">Call us</b>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
        </svg>
      </a>
      <a className="whatsapp" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <b aria-hidden="true">WhatsApp</b>
        <svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 28l1.800-6.300A12 12 0 1 1 10.400 26z" />
          <path fill="currentColor" stroke="none" d="M12 9.500c-.9 0-2 1-2 2.800 0 4 5.700 9.700 9.700 9.700 1.800 0 2.800-1.100 2.800-2 0-.5-2.900-2-3.400-2-.6 0-1.200 1.500-1.700 1.500-1 0-4.900-3.900-4.900-4.900 0-.5 1.500-1.100 1.500-1.700 0-.5-1.500-3.400-2-3.400z" />
        </svg>
      </a>
    </div>
  );
}
