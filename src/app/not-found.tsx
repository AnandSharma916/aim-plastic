import type { Metadata } from "next";
import Link from "next/link";
import { Enquiry } from "@/components/enquiry";
import { PageHead } from "@/components/page-head";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main>
      <PageHead title="This page is not here" text="The link may be old. Our products are one click away, or send us your requirement below." image="/img/red-granules.jpg" ground="#17191d" ink="#ffffff">
        <div className="actions">
          <Link className="btn accent" href="/#products">See all products</Link>
          <Link className="btn ghost" href="/">Go to homepage</Link>
        </div>
      </PageHead>
      <Enquiry />
    </main>
  );
}
