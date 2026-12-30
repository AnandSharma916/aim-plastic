"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

const sideways: Record<string, gsap.TweenVars> = { left: { x: -70 }, right: { x: 70 } };

/** What an element stays on screen with: itself, or the box its sticky parent is held inside. */
function stays(el: Element) {
  for (let e: Element | null = el; e && e.tagName !== "MAIN"; e = e.parentElement) {
    // A stacked product sheet is gone once the next one has covered it, so it counts as its own box.
    if (e.tagName === "ARTICLE") return e;
    if (getComputedStyle(e).position === "sticky") return e.parentElement!;
  }
  return el;
}

/** Plays when the trigger enters from either edge of the screen and rewinds when it leaves. */
const replay = (trigger: Element, start = "top 88%"): ScrollTrigger.Vars => ({
  trigger,
  start,
  endTrigger: stays(trigger),
  end: "bottom 70px",
  toggleActions: "play reverse play reverse",
});

/**
 * Smooth scrolling, plus effects switched on by data attributes:
 * reveal, rise, title, words, clip, expand, draw, grow, count, drift, run, lift and deck.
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
          scrollTrigger: replay(group, "top 85%"),
        });
      }
      for (const el of gsap.utils.toArray<HTMLElement>("[data-rise]")) {
        gsap.from(el, {
          ...(sideways[el.dataset.rise!] ?? { y: 60 }),
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: replay(el, "top 90%"),
        });
      }
      // Page openings use CSS animations; run them again when the reader scrolls back up.
      for (const el of gsap.utils.toArray<HTMLElement>(".page-head, .product-hero")) {
        ScrollTrigger.create({
          trigger: el,
          start: "top top",
          end: "bottom 70px",
          onEnterBack: () => {
            for (const a of el.getAnimations({ subtree: true })) {
              a.cancel();
              a.play();
            }
          },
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
              scrollTrigger: replay(el),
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
          scrollTrigger: replay(el),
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
          scrollTrigger: replay(bar, "top 90%"),
        });
      }
      for (const el of gsap.utils.toArray<HTMLElement>("[data-count]")) {
        const counter = { v: 0 };
        const end = Number(el.dataset.count);
        const print = () => {
          el.textContent = Math.round(counter.v).toLocaleString("en-IN");
        };
        print();
        gsap.to(counter, {
          v: end,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: replay(el, "top 90%"),
          onUpdate: print,
        });
      }

      for (const img of gsap.utils.toArray<HTMLElement>("[data-drift]")) {
        gsap.fromTo(
          img,
          { yPercent: -6 },
          { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, scrub: true } },
        );
      }

      // Lines of type travel with the scroll and return when it reverses.
      for (const el of gsap.utils.toArray<HTMLElement>("[data-run]")) {
        const [from, to] = el.dataset.run === "left" ? [-6, -18] : [-30, -18];
        gsap.fromTo(el, { xPercent: from }, { xPercent: to, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 1.2 } });
      }
      for (const el of gsap.utils.toArray<HTMLElement>("[data-lift]")) {
        const y = el.dataset.lift === "up" ? 90 : -90;
        gsap.fromTo(el, { y }, { y: -y, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      }
      // A card sinks back while the next one climbs over it.
      for (const deck of gsap.utils.toArray<HTMLElement>("[data-deck]")) {
        const cards = [...deck.children];
        cards.slice(1).forEach((next, i) => {
          gsap.to(cards[i].firstElementChild, {
            scale: 0.88,
            rotateX: -9,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 120px", scrub: true },
          });
        });
      }
      // Opening an answer or changing a grade moves everything below it.
      let timer = 0;
      const resized = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 300);
      });
      resized.observe(document.body);

      return () => {
        clearTimeout(timer);
        resized.disconnect();
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, [pathname]);

  return null;
}
