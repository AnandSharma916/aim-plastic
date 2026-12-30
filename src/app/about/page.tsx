import type { Metadata } from "next";
import { About, Capacity } from "@/components/company";
import { Enquiry } from "@/components/enquiry";
import { PageHead } from "@/components/page-head";
import { Quality } from "@/components/quality";

export const metadata: Metadata = {
  title: "About our PVC compound plant in Bawana, Delhi",
  description: "Aim Plastic makes, tests and supplies PVC compound, masterbatch and transparent granules from its plant in Bawana, Delhi.",
  alternates: { canonical: "/about" },
};

const reasons = [
  { name: "Custom formulations", text: "Hardness, flexibility, colour and additives set to your specification." },
  { name: "Tested material", text: "Manufactured products are tested before they go out." },
  { name: "Timely delivery", text: "7 to 10 days, depending on the grade." },
  { name: "Competitive pricing", text: "Bulk and wholesale orders get special pricing." },
];

export default function AboutPage() {
  return (
    <main>
      <PageHead
        title="A Delhi plant that makes compound for cable, pipe and moulding"
        text="We have been manufacturing since 2016, in the DSIIDC Industrial Area at Bawana."
        image="/img/oem.jpg"
        ground="#071a3d"
        ink="#ffffff"
      />
      <About />
      <section className="properties" style={{ background: "#ffc21a", color: "#17191d" }}>
        <div className="wrap">
          <h2 data-title>Why buyers work with us</h2>
          <dl data-reveal>
            {reasons.map((r) => <div key={r.name}><dt>{r.name}</dt><dd>{r.text}</dd></div>)}
          </dl>
        </div>
      </section>
      <Quality />
      <Capacity />
      <Enquiry />
    </main>
  );
}
