import type { Metadata } from "next";
import { Enquiry } from "@/components/enquiry";
import { PageHead } from "@/components/page-head";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact and price enquiry",
  description: `Ask Aim Plastic for a PVC compound price. Call ${site.phoneLabel}, message us on WhatsApp or send the enquiry form.`,
  alternates: { canonical: "/contact" },
};

const map = `https://maps.google.com/maps?q=${encodeURIComponent(site.address)}&z=15&output=embed`;

export default function ContactPage() {
  return (
    <main>
      <PageHead title="Get a price for your compound" text={`Call, message or send the form. We are open ${site.hours}.`} image="/img/pvc-compound.jpg" ground="#ffc21a" ink="#17191d">
        <div className="actions">
          <a className="btn blue" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp us</a>
          <a className="btn outline" href={`tel:${site.phone}`}>Call {site.phoneLabel}</a>
        </div>
      </PageHead>
      <Enquiry title="Send your requirement" />
      <section className="map">
        <iframe src={map} title="Map to the Aim Plastic plant in Bawana, New Delhi" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </main>
  );
}
