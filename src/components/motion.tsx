"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

/**
 * Smooth scrolling, plus effects switched on by data attributes:
 * reveal, title, words, clip, expand, draw, grow, count and drift.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: true });
      const raf = (t: number) => lenis.raf(t * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      for (const group of gsap.utils.toArray<HTMLElement>("[data-reveal]")) {
        gsap.from(group.children, {
          y: 48,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      }
      // Headings rise line by line from behind a mask.
      for (const el of gsap.utils.toArray<HTMLElement>("[data-title]")) {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "title-line",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.lines, {
              yPercent: 110,
              duration: 1.1,
              ease: "power4.out",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
      }
      // Statement text inks in word by word.
      for (const el of gsap.utils.toArray<HTMLElement>("[data-words]")) {
        const { words } = SplitText.create(el, { type: "words" });
        gsap.from(words, {
          opacity: 0.16,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: true },
        });
      }
      for (const el of gsap.utils.toArray<HTMLElement>("[data-clip]")) {
        gsap.from(el, {
          clipPath: "inset(100% 0% 0% 0%)",
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      }
      for (const el of gsap.utils.toArray<HTMLElement>("[data-expand]")) {
        gsap.fromTo(
          el,
          { clipPath: "inset(14% 16% 14% 16% round 28px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 90%", end: "top 15%", scrub: true },
          },
        );
      }
      for (const el of gsap.utils.toArray<HTMLElement>("[data-draw]")) {
        gsap.from(el, {
          scaleY: 0,
          ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top 65%", end: "bottom 65%", scrub: true },
        });
      }
      for (const bar of gsap.utils.toArray<HTMLElement>("[data-grow]")) {
        gsap.from(bar, {
          scaleX: 0,
          duration: 1.4,
          ease: "power3.inOut",
          scrollTrigger: { trigger: bar, start: "top 90%", once: true },
        });
      }
      for (const el of gsap.utils.toArray<HTMLElement>("[data-count]")) {
        const counter = { v: 0 };
        const end = Number(el.dataset.count);
        gsap.to(counter, {
          v: end,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(counter.v).toLocaleString("en-IN");
          },
        });
      }

      for (const img of gsap.utils.toArray<HTMLElement>("[data-drift]")) {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, scrub: true } },
        );
      }

      return () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, [pathname]);

  return null;
}
