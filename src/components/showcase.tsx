import Image from "next/image";
import { Fragment } from "react";
import { products } from "@/lib/site";

const rows = [
  { way: "left", items: products.slice(0, 3).map((p) => ({ text: p.name, image: p.image })) },
  {
    way: "right",
    items: [
      { text: "Cables", image: "/img/use/cable-drum.jpg" },
      { text: "Pipes", image: "/img/use/pipes.jpg" },
      { text: "Hoses", image: "/img/use/hoses.jpg" },
      { text: "Wiring", image: "/img/use/wiring.jpg" },
    ],
  },
];

/** Oversized lines that travel with the scroll, and back again. Decorative: the same words are in the sections below. */
export function Ribbon() {
  return (
    <section className="ribbon" aria-hidden="true">
      {rows.map((row) => (
        <div key={row.way} data-run={row.way}>
          {[0, 1].map((copy) => (
            <Fragment key={copy}>
              {row.items.map((x) => (
                <Fragment key={x.text}>
                  <span>{x.text}</span>
                  <i><Image src={x.image} alt="" fill sizes="320px" /></i>
                </Fragment>
              ))}
            </Fragment>
          ))}
        </div>
      ))}
    </section>
  );
}

const oem = products.find((p) => p.slug === "oem-pvc-compounding")!;
const looks = [
  { image: "/img/oem.jpg", ground: "#0b55c9", ink: "#fff" },
  { image: "/img/red-granules.jpg", ground: "#b3201b", ink: "#fff" },
  { image: "/img/transparent-granules.jpg", ground: "#0a7048", ink: "#fff" },
  { image: "/img/cable.jpg", ground: "#ffc21a", ink: "#17191d" },
];

/** Cards that climb over one another; the covered card sinks back. */
export function Deck() {
  return (
    <section className="deck" id="custom">
      <div className="wrap">
        <h2 data-title>Compounded your way</h2>
        <ol data-deck>
          {oem.properties.map((x, i) => (
            <li key={x.name}>
              <div style={{ background: looks[i].ground, color: looks[i].ink }}>
                <div><h3>{x.name}</h3><p>{x.text}</p></div>
                <div className="deck-photo"><Image src={looks[i].image} alt="" fill sizes="(max-width: 900px) 92vw, 640px" /></div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
