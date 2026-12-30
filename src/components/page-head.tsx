import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

/** Opening block for the inner pages. */
export function PageHead({ title, text, image, ground, ink, children }: { title: string; text: string; image: string; ground: string; ink: string; children?: ReactNode }) {
  return (
    <section className="page-head" style={{ background: ground, color: ink } as CSSProperties}>
      <div className="page-photo"><Image src={image} alt="" fill preload sizes="(max-width: 900px) 100vw, 50vw" /></div>
      <div className="wrap">
        <h1>{title}</h1>
        <p>{text}</p>
        {children}
      </div>
    </section>
  );
}
