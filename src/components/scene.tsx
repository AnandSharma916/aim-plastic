"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Granules } from "@/lib/granules";
import { products } from "@/lib/site";
import { useProgress } from "@/lib/use-progress";

const last = products.length;

/** Pinned 3D scene: scrolling turns one heap of granules into each product in turn. */
export function Scene() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Granules>(undefined);
  const latest = useRef(0);
  const [chapter, setChapter] = useState(0);
  const [flat, setFlat] = useState(false);

  useProgress(root, "pinned", (p) => {
    latest.current = p * last;
    const near = Math.round(p * last);
    setChapter(near);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scene.current?.setProgress(still ? near : p * last);
  });

  useEffect(() => {
    let gone = false;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let loading = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        scene.current?.setActive(entry.isIntersecting);
        if (!entry.isIntersecting || loading) return;
        loading = true;
        import("@/lib/granules")
          .then(({ createGranules }) => {
            if (gone) return;
            scene.current = createGranules(canvas.current!, still);
            scene.current.setProgress(still ? Math.round(latest.current) : latest.current);
          })
          .catch(() => {
            // No WebGL: show product photos instead.
            if (!gone) setFlat(true);
          });
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    observer.observe(root.current!);
    // Fetch the 3D code two screens early, so slow connections do not show an empty section.
    const early = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        early.disconnect();
        import("@/lib/granules").catch(() => {});
      },
      { rootMargin: "0px 0px 200% 0px" },
    );
    early.observe(root.current!);
    return () => {
      gone = true;
      observer.disconnect();
      early.disconnect();
      scene.current?.dispose();
      scene.current = undefined;
    };
  }, []);

  function jump(index: number) {
    const el = root.current!;
    const stage = el.firstElementChild as HTMLElement;
    const top = el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(stage).top);
    scrollTo({ top: top + ((el.offsetHeight - stage.offsetHeight) * index) / last, behavior: "smooth" });
  }

  const product = products[Math.max(0, chapter - 1)];

  return (
    <section ref={root} className="scene" style={{ background: product.ground, color: product.ink }}>
      <div className="scene-stage">
        <div className="scene-view" aria-hidden="true">
          <canvas ref={canvas} />
          {flat && <Image key={product.slug} src={product.image} alt="" fill sizes="50vw" />}
        </div>

        <div className={chapter === 0 ? "wrap scene-open on" : "wrap scene-open"} inert={chapter !== 0}>
          <h2>Same granule, five jobs</h2>
        </div>

        {products.map((p, i) => (
          <div key={p.slug} className={chapter === i + 1 ? "wrap scene-product on" : "wrap scene-product"} inert={chapter !== i + 1}>
            <h2>{p.name.split(" ").map((word) => <span key={word}>{word} </span>)}</h2>
            <a className="btn white" href="#contact" data-product={p.name}>Ask for a price</a>
          </div>
        ))}

        <nav className="wrap scene-nav" aria-label="Products in this scene">
          {products.map((p, i) => (
            <button key={p.slug} type="button" aria-current={chapter === i + 1} onClick={() => jump(i + 1)}>
              <span>{p.name}</span>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
