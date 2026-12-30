import { type FormEvent, useState, useTransition } from "react";
import { type EnquiryResult, sendEnquiry } from "@/app/actions";
import { site } from "@/lib/site";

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
}

/** Shared by the page form and the popup. The button pressed ("send" or "whatsapp") decides the route. */
export function useEnquiry() {
  const [result, setResult] = useState<EnquiryResult>();
  const [sending, startSending] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "whatsapp") {
      openWhatsApp(data);
      setResult({ ok: true, message: "WhatsApp should open with these details. Press send there to reach us." });
      return;
    }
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

  return { result, sending, submit };
}
