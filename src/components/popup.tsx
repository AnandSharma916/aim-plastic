"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/site";
import { useEnquiry } from "@/lib/use-enquiry";

const DELAY = 5_000;
/** Kept in memory, so it opens by itself again after a reload but not on every page change. */
let shown = false;

/** Short enquiry form in a dialog. Opens from any #contact link (data-product picks the product), and once by itself each time the site is loaded. */
export function Popup() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [product, setProduct] = useState(products[0].name);
  const { result, sending, submit } = useEnquiry();

  useEffect(() => {
    const open = () => {
      if (!dialog.current!.open) dialog.current!.showModal();
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const link = (e.target as Element).closest?.<HTMLElement>('a[href="#contact"]');
      if (!link) return;
      e.preventDefault();
      e.stopPropagation(); // Keeps the smooth scroller from jumping to the page form.
      if (link.dataset.product) setProduct(link.dataset.product);
      open();
    };
    // Waits while the visitor is typing, in the menu, or already at the page form.
    const timer = setInterval(() => {
      if (shown) return clearInterval(timer);
      const form = document.querySelector("#contact")?.getBoundingClientRect();
      const atForm = form && form.top < innerHeight && form.bottom > 0;
      const busy = document.hidden || document.activeElement?.matches("input, textarea, select") || document.querySelector(".menu-open");
      if (atForm || busy || dialog.current!.open) return;
      shown = true;
      open();
    }, DELAY);

    document.addEventListener("click", onClick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="popup"
      aria-labelledby="popup-title"
      data-lenis-prevent
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="popup-box">
        <button type="button" className="popup-close" aria-label="Close" onClick={() => dialog.current!.close()}>
          <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
        </button>
        <div className="popup-photo"><Image src="/img/banner/oem.jpg" alt="" fill loading="eager" sizes="(max-width: 760px) 1px, 380px" /></div>
        <form className="fields" onSubmit={submit}>
          <div className="full">
            <h2 id="popup-title">Get a price</h2>
            <p>Tell us what you need. We will reply with a suitable compound and a price.</p>
          </div>
          <label className="full">
            Product
            <select key={product} name="product" defaultValue={product}>
              {products.map((p) => <option key={p.slug}>{p.name}</option>)}
              <option>Something else</option>
            </select>
          </label>
          <label>Your name<input name="name" autoComplete="name" required /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" required minLength={8} /></label>
          <label className="full">Quantity and use (optional)<input name="message" placeholder="e.g. 500 kg a month for house wiring" /></label>
          <label className="trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <div className="actions full">
            <button className="btn blue" value="send" aria-disabled={sending}>{sending ? "Sending..." : "Send enquiry"}</button>
            <button className="btn outline" value="whatsapp">Send on WhatsApp</button>
          </div>
          <p className={result?.ok === false ? "full sent bad" : "full sent"} role="status">{result?.message}</p>
        </form>
      </div>
    </dialog>
  );
}
