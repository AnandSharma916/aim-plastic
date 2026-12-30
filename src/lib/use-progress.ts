import { type RefObject, useEffect, useEffectEvent } from "react";

/**
 * Reports 0 to 1 as the reader scrolls.
 * "pinned": while the section's sticky first child is held in place.
 * "passing": from the element entering the viewport to its centre passing the upper third.
 */
export function useProgress(ref: RefObject<HTMLElement | null>, mode: "pinned" | "passing", report: (p: number) => void) {
  const onProgress = useEffectEvent(report);

  useEffect(() => {
    const el = ref.current!;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      let p: number;
      if (mode === "pinned") {
        const stage = el.firstElementChild as HTMLElement;
        p = (parseFloat(getComputedStyle(stage).top) - box.top) / (box.height - stage.offsetHeight);
      } else {
        p = (innerHeight * 0.85 - box.top) / (innerHeight * 0.5 + box.height * 0.5);
      }
      onProgress(Math.min(1, Math.max(0, p)));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(measure);
    };
    queue();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, [ref, mode]);
}
