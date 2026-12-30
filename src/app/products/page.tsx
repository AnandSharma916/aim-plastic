import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Range } from "@/components/company";
import { Enquiry } from "@/components/enquiry";
import { Finder } from "@/components/finder";
import { PageHead } from "@/components/page-head";
import { products } from "@/lib/site";

export const metadata: Metadata = {
  title: "PVC compounds, masterbatch and granules",
  description: "PVC cable compound, flame retardant, lead-free, rigid and flexible PVC compounds, plus masterbatch and transparent granules.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <main>
      <PageHead
        title="PVC compounds for every line you run"
        text="Five compounds made at our Bawana plant, plus masterbatch, transparent granules and calcium carbonate."
        image="/img/transparent-granules.jpg"
        ground="#0b55c9"
        ink="#ffffff"
      >
        <a className="btn accent" href="#finder">Find your grade</a>
      </PageHead>

      <section className="stack">
        {products.map((p) => (
          <article key={p.slug} style={{ background: p.ground, color: p.ink }}>
            <div className="wrap">
              <div data-rise="left">
                <h2>{p.name}</h2>
                <p>{p.short}</p>
                <ul>{p.grades.map((g) => p.slug !== "oem-pvc-compounding" && <li key={g.name}>{g.name}</li>)}</ul>
                <Link className="btn white" href={`/products/${p.slug}`}>View {p.name}</Link>
              </div>
              <div className="stack-photo" data-clip><Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 92vw, 50vw" /></div>
            </div>
          </article>
        ))}
      </section>

      <section className="lineup"><div className="wrap"><Range /></div></section>
      <Finder />
      <Enquiry />
    </main>
  );
}
