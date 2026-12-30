"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { products } from "@/lib/site";

/** Homepage slider. The progress bar's CSS animation is the timer, so pausing it pauses the slider. */
export function Banner() {
  const [{ current, previous }, setState] = useState({ current: 0, previous: -1 });
  const [paused, setPaused] = useState(false);
  const touch = useRef(0);

  const show = (index: number) =>
    setState((s) => {
      const next = (index + products.length) % products.length;
      return next === s.current ? s : { current: next, previous: s.current };
    });

  return (
    <section
      className={paused ? "banner paused" : "banner"}
      aria-roledescription="carousel"
      aria-label="Our products"
      onTouchStart={(e) => {
        touch.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        const moved = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
      }}
    >
      {products.map((p, i) => (
        <div
          key={p.slug}
          className={`slide ${i === current ? "on" : i === previous ? "was" : ""}`}
          aria-hidden={i !== current}
          inert={i !== current}
        >
          <Image src={p.banner} alt="" fill sizes="100vw" preload={i === 0} loading={i === 0 ? undefined : "lazy"} />
          <div className="wrap">
            {i === 0 ? <h1>{p.headline}</h1> : <h2>{p.headline}</h2>}
            <p>{p.short}</p>
            <div className="actions">
              <a className="btn accent" href="#contact">Get a quote</a>
              <Link className="btn ghost" href={`/products/${p.slug}`}>View product</Link>
            </div>
          </div>
        </div>
      ))}

      <div className="banner-nav">
        <div className="wrap">
          {products.map((p, i) => (
            <button key={p.slug} type="button" aria-current={i === current} onClick={() => show(i)}>
              <i>{i === current && <b onAnimationEnd={() => show(current + 1)} />}</i>
              <span>{p.name}</span>
            </button>
          ))}
          <button type="button" className="pause" onClick={() => setPaused(!paused)} aria-label={paused ? "Play slides" : "Pause slides"}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M7 4l13 8-13 8z" : "M6 4h4v16H6zM14 4h4v16h-4z"} />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
