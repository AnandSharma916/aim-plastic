import Image from "next/image";
import Link from "next/link";
import { products, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap" data-reveal>
        <div>
          <Link href="/" className="footer-logo"><Image src="/img/logo.png" alt="Aim Plastic home" width={462} height={240} /></Link>
          <p>{site.address}</p>
          <p>Open {site.hours}</p>
        </div>
        <nav aria-label="Products">
          <h2>Products</h2>
          {products.map((p) => <a key={p.slug} href="#contact" data-product={p.name}>{p.name}</a>)}
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <Link href="/#about">About</Link>
          <Link href="/#gallery">Gallery</Link>
          <Link href="/#process">Process</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <div className="reach">
          <h2>Reach us</h2>
          <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.map} target="_blank" rel="noreferrer">Open in Google Maps</a>
          <a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a>
        </div>
      </div>
    </footer>
  );
}
