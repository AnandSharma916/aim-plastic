"use client";

import Image from "next/image";
import { products, site } from "@/lib/site";
import { useEnquiry } from "@/lib/use-enquiry";

/** Enquiry form. Emails the plant through a server action, or opens WhatsApp with the details filled in. */
export function Enquiry({ product, title = "Tell us what you are making" }: { product?: string; title?: string }) {
  const { result, sending, submit } = useEnquiry();

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact-side">
          <h2 data-title>{title}</h2>
          <p>Send the grade, quantity and application. We will reply with a suitable compound and a price.</p>
          <dl data-reveal>
            <div><dt>Phone</dt><dd><a href={`tel:${site.phone}`}>{site.phoneLabel}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>Plant</dt><dd><a href={site.map} target="_blank" rel="noreferrer">{site.address}</a></dd></div>
            <div><dt>Hours</dt><dd>{site.hours}</dd></div>
          </dl>
        </div>
        <form className="fields" data-rise onSubmit={submit}>
          <fieldset className="full">
            <legend>Which product?</legend>
            <div className="picks">
              {products.map((p) => (
                <label key={p.slug}>
                  <input type="radio" name="product" value={p.name} defaultChecked={p.name === (product ?? products[0].name)} />
                  <Image src={p.image} alt="" width={96} height={72} />
                  {p.name}
                </label>
              ))}
              <label>
                <input type="radio" name="product" value="Something else" />
                <i aria-hidden="true">?</i>
                Something else
              </label>
            </div>
          </fieldset>
          <label>What will you make?<input name="use" placeholder="e.g. house wiring cable" /></label>
          <label>Quantity<input name="quantity" placeholder="e.g. 500 kg a month" /></label>
          <label>Your name<input name="name" autoComplete="name" required /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" required minLength={8} /></label>
          <label>Company (optional)<input name="company" autoComplete="organization" /></label>
          <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
          <label className="full">Anything else? (optional)<textarea name="message" rows={3} placeholder="Hardness, colour, standard or test you need" /></label>
          <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <div className="actions full">
            <button className="btn blue" value="send" aria-disabled={sending}>{sending ? "Sending..." : "Send enquiry"}</button>
            <button className="btn outline" value="whatsapp">Send on WhatsApp</button>
          </div>
          <p className={result?.ok === false ? "full sent bad" : "full sent"} role="status">{result?.message}</p>
        </form>
      </div>
    </section>
  );
}
