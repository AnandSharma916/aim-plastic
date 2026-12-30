"use server";

import { headers } from "next/headers";
import { site } from "@/lib/site";

export type EnquiryResult = { ok: boolean; message: string };

const failed: EnquiryResult = {
  ok: false,
  message: `We could not send your enquiry. Please use WhatsApp or call ${site.phoneLabel}.`,
};

/** Sends per visitor, kept in memory. It slows down simple spam; it is not shared between servers. */
const recent = new Map<string, number[]>();
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;

function tooMany(visitor: string) {
  const now = Date.now();
  for (const [key, times] of recent) if (now - times[times.length - 1] > WINDOW) recent.delete(key);
  const times = (recent.get(visitor) ?? []).filter((t) => now - t < WINDOW);
  if (times.length >= LIMIT) return true;
  recent.set(visitor, [...times, now]);
  return false;
}

/** Emails an enquiry to the plant through Resend. Settings are in .env.local; see .env.example. */
export async function sendEnquiry(data: FormData): Promise<EnquiryResult> {
  const get = (key: string, max = 120) => {
    const value = data.get(key);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };
  const line = (key: string) => get(key).replace(/\s+/g, " ");

  // Hidden field that only bots fill in. Answer as if it worked.
  if (get("website")) return { ok: true, message: "Thank you. We have your enquiry." };

  const name = line("name");
  const phone = line("phone");
  const email = line("email");
  if (!name || phone.replace(/\D/g, "").length < 8) return { ok: false, message: "Please enter your name and a full phone number." };
  if (email && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return { ok: false, message: "Please check your email address." };

  const visitor = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(visitor)) return { ok: false, message: `You have sent several enquiries already. Please call ${site.phoneLabel}.` };

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("Enquiry not sent: RESEND_API_KEY is not set.");
    return failed;
  }

  const product = line("product") || "Something else";
  const text = [
    ["Product", product],
    ["Application", line("use")],
    ["Quantity", line("quantity")],
    ["Name", name],
    ["Company", line("company")],
    ["Phone", phone],
    ["Email", email],
    ["Details", get("message", 3000)],
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM || "Aim Plastic website <onboarding@resend.dev>",
        to: [process.env.ENQUIRY_TO || site.email],
        subject: `Website enquiry: ${product} (${name})`,
        text,
        ...(email && { reply_to: email }),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Enquiry not sent: Resend answered", response.status, await response.text());
      return failed;
    }
  } catch (error) {
    console.error("Enquiry not sent:", error);
    return failed;
  }
  return { ok: true, message: `Thank you, ${name}. We have your enquiry and will contact you on ${phone}.` };
}
