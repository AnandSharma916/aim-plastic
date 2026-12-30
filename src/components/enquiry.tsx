"use client";

import Image from "next/image";
import { type FormEvent, useState, useTransition } from "react";
import { type EnquiryResult, sendEnquiry } from "@/app/actions";
import { products, site } from "@/lib/site";

/** Enquiry form. Emails the plant through a server action, or opens WhatsApp with the details filled in. */
export function Enquiry({ product, title = "Tell us what you are making" }: { product?: string; title?: string }) {
  const [result, setResult] = useState<EnquiryResult>();
  const [sending, startSending] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const via = (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    if (via === "whatsapp") return openWhatsApp(data);
    if (sending) return;

    setResult(undefined);
    startSending(async () => {
      try {
        const answer = await sendEnquiry(data);
        setResult(answer);
        if (answer.ok) form.reset();
      } catch {
        setResult({ ok: false, message: `No connection. Please try again, or call ${site.phoneLabel}.` });
      }
    });
  }

  function openWhatsApp(data: FormData) {
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const text = [
      `Enquiry: ${get("product")}`,
      get("use") && `Application: ${get("use")}`,
      get("quantity") && `Quantity: ${get("quantity")}`,
      `Name: ${get("name")}`,
      get("company") && `Company: ${get("company")}`,
      `Phone: ${get("phone")}`,
      get("email") && `Email: ${get("email")}`,
      get("message") && `Details: ${get("message")}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setResult({ ok: true, message: "WhatsApp should open with these details. Press send there to reach us." });
  }

  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact-side">
          <h2 data-title>{title}</h2>
          <p>Send the grade, quantity and application. We will reply with a suitable compound and a price.</p>
          <dl>
            <div><dt>Phone</dt><dd><a href={`tel:${site.phone}`}>{site.phoneLabel}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>Plant</dt><dd><a href={site.map} target="_blank" rel="noreferrer">{site.address}</a></dd></div>
            <div><dt>Hours</dt><dd>{site.hours}</dd></div>
          </dl>
        </div>
        <form onSubmit={submit}>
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
