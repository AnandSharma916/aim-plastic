"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { products, site } from "@/lib/site";

/** `grade` must match a grade name of that product in site.ts, which supplies the text shown. */
const uses = [
  { name: "House wiring", slug: "pvc-cable-compound", grade: "Insulation", image: "/img/use/wiring.jpg" },
  { name: "Industrial cable", slug: "pvc-cable-compound", grade: "Industrial", image: "/img/use/cable-drum.jpg" },
  { name: "Metro and public buildings", slug: "flame-retardant-pvc-compound", grade: "High performance", image: "/img/use/construction.jpg" },
  { name: "Lead-restricted cable", slug: "lead-free-pvc-compound", grade: "Wire and cable", image: "/img/lead-free.jpg" },
  { name: "Pipes and fittings", slug: "pvc-compound-manufacturer", grade: "Rigid", image: "/img/use/pipes.jpg" },
  { name: "Hoses and tubes", slug: "pvc-compound-manufacturer", grade: "Flexible", image: "/img/use/hoses.jpg" },
  { name: "Shoe soles", slug: "pvc-compound-manufacturer", grade: "Footwear", image: "/img/pvc-compound.jpg" },
  { name: "Seals and gaskets", slug: "pvc-compound-manufacturer", grade: "Rubberised", image: "/img/plant-sample.jpg" },
  { name: "Clear sheets", slug: "pvc-compound-manufacturer", grade: "Transparent", image: "/img/transparent-granules.jpg" },
];

/** Pick an application, get the matching grade. */
export function Finder() {
  const [active, setActive] = useState(0);
  const use = uses[active];
  const product = products.find((p) => p.slug === use.slug)!;
  const grade = product.grades.find((g) => g.name === use.grade);
  const message = encodeURIComponent(`Enquiry: ${product.name}, ${use.grade} grade\nFor: ${use.name}`);

  return (
    <section className="finder" id="finder">
      <div className="wrap">
        <div>
          <h2 data-title>What are you making?</h2>
          <p>Choose the closest match and we will point you to a grade.</p>
          <div className="finder-list">
            {uses.map((u, i) => (
              <button key={u.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                <span>{u.name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="finder-result" aria-live="polite">
          <div className="finder-photo">
            <Image key={use.image} src={use.image} alt="" fill sizes="(max-width: 900px) 92vw, 620px" />
          </div>
          <div className="finder-text">
            <h3>{product.name}, {use.grade.toLowerCase()} grade</h3>
            <p>{grade?.text}</p>
            {product.trade && (
              <dl>
                {product.trade.map((t) => (
                  <div key={t.label}><dt>{t.label}</dt><dd>{t.value}</dd></div>
                ))}
              </dl>
            )}
            <div className="actions">
              <a className="btn blue" href={`https://wa.me/${site.whatsapp}?text=${message}`} target="_blank" rel="noreferrer">Ask for a price</a>
              <Link className="btn outline" href={`/products/${product.slug}`}>View product</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
