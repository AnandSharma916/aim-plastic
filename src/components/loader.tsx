import Image from "next/image";
import type { CSSProperties } from "react";

const colours = ["#0b55c9", "#e3261f", "#ffc21a", "#0a7048", "#17191d"];

/**
 * Opening screen: granules drop into a row, melt into one strand, and the page opens along it.
 * CSS only, so it always clears even if scripts are slow or fail. See .loader in pages.css.
 */
export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-top"><Image src="/img/logo.png" alt="" width={462} height={240} preload /></div>
      <div className="loader-bottom" />
      <div className="loader-row">
        {Array.from({ length: 10 }, (_, i) => (
          <i key={i} style={{ background: colours[i % colours.length], "--i": i } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}
