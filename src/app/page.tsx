import Image from "next/image";
import Link from "next/link";
import { About, Capacity, Range } from "@/components/company";
import { Enquiry } from "@/components/enquiry";
import { Finder } from "@/components/finder";
import { Banner } from "@/components/banner";
import { Scene } from "@/components/scene";
import { Laptop } from "@/components/laptop";
import { PlantLine } from "@/components/line";
import { Ordering } from "@/components/ordering";
import { Quality } from "@/components/quality";
import { faqs, products, site } from "@/lib/site";

const industries = [
  { name: "Cable manufacturing", image: "/img/use/cable-drum.jpg" },
  { name: "Building wiring", image: "/img/use/wiring.jpg" },
  { name: "Pipes and fittings", image: "/img/use/pipes.jpg" },
  { name: "Hoses and tubes", image: "/img/use/hoses.jpg" },
  { name: "Construction", image: "/img/use/construction.jpg" },
  { name: "Power and conductors", image: "/img/use/copper.jpg" },
];

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  foundingDate: "2016",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No N-98, DSIIDC Industrial Area, Sector 5, Bawana",
    addressLocality: "New Delhi",
    postalCode: "110039",
    addressCountry: "IN",
  },
};

export default function Home() {
  return (
    <main className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      <Banner />

      <About />

      <Scene />

      <Finder />

      <section className="lineup" id="products">
        <div className="wrap">
          <h2 data-title>Our PVC compounds</h2>
          <div className="panels">
            {products.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`}>
                <Image src={p.image} alt={p.imageAlt} fill sizes="(max-width: 900px) 92vw, 640px" />
                <h3>{p.name}</h3>
                <div><p>{p.short}</p><span>View details</span></div>
              </Link>
            ))}
          </div>
          <Range />
        </div>
      </section>

      <PlantLine />

      <Quality />

      <Laptop />

      <section className="uses" id="industries">
        <div className="wrap">
          <h2 data-title>Where our compound goes</h2>
          <ul>
            {industries.map((x) => (
              <li key={x.name} data-clip>
                <Image src={x.image} alt="" fill sizes="(max-width: 900px) 92vw, 640px" data-drift />
                <h3>{x.name}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Capacity />

      <Ordering />

      <section className="match">
        <div className="match-photo" data-expand>
          <Image src="/img/banner/oem.jpg" alt="Jars of coloured PVC granules" fill sizes="100vw" data-drift />
        </div>
        <div className="wrap">
          <h2 data-title>Need a special colour or hardness?</h2>
          <p>Send a sample or your specification. We make the compound to match.</p>
          <a className="btn accent" href="#contact">Request a custom grade</a>
        </div>
      </section>

      <section className="voices">
        <div className="wrap">
          <h2 data-title>What cable makers say</h2>
          <div data-reveal>
            <blockquote>
              <p>Finally found one of the best PVC compound manufacturers in India to provide such good quality at an affordable rate.</p>
              <footer>Ocean Cables</footer>
            </blockquote>
            <blockquote>
              <p>We are glad to experience such good and consistent quality all through the year.</p>
              <footer>Griptronics</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="wrap">
          <h2 data-title>Questions buyers ask</h2>
          <div>
            {faqs.map((f) => (
              <details key={f.q} name="faq"><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <Enquiry />
    </main>
  );
}
