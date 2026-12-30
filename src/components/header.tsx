"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Announce } from "@/components/announce";
import { products, site } from "@/lib/site";

const links = [
  { label: "About", section: "about" },
  { label: "Gallery", section: "gallery" },
  { label: "Process", section: "process" },
  { label: "Quality", section: "quality" },
  { label: "Industries", section: "industries" },
  { label: "FAQ", section: "faq" },
];

const phoneIcon = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
  </svg>
);

/** Id of the homepage section now in the middle of the screen. */
function useCurrentSection(pathname: string) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find((e) => e.isIntersecting);
        if (entry) setCurrent(entry.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("main.home > section").forEach((s) => observer.observe(s));
    return () => {
      observer.disconnect();
      setCurrent("");
    };
  }, [pathname]);
  return current;
}

export function Header() {
  const pathname = usePathname();
  const current = useCurrentSection(pathname);
  const [mega, setMega] = useState(false);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<string>();
  const lit = hovered ?? (mega ? "products" : current);

  // Slide the highlight under the lit item.
  useEffect(() => {
    const place = () => {
      const bar = nav.current!;
      const item = bar.querySelector<HTMLElement>("[data-lit]");
      bar.classList.toggle("has-lit", !!item);
      if (!item) return;
      const box = item.getBoundingClientRect();
      bar.style.setProperty("--x", `${box.left - bar.getBoundingClientRect().left}px`);
      bar.style.setProperty("--w", `${box.width}px`);
    };
    place();
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [lit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMega(false);
      setOpen(false);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // Close either menu once a link inside it is followed.
  const closeOnLink = (e: MouseEvent) => {
    if (!(e.target as Element).closest("a")) return;
    setMega(false);
    setOpen(false);
  };

  return (
    <>
      <Announce />
      <header className={open ? "header menu-open" : "header"} onClick={closeOnLink}>
        <div className="wrap">
          <Link href="/" aria-label="Aim Plastic home">
            <Image src="/img/logo.png" alt="Aim Plastic" width={462} height={240} className="logo" loading="eager" />
          </Link>

          <nav ref={nav} className="main-nav" aria-label="Main" onPointerLeave={() => setHovered(undefined)}>
            <i className="nav-pill" aria-hidden="true" />
            <div
              className={mega ? "mega open" : "mega"}
              onPointerEnter={(e) => e.pointerType === "mouse" && setMega(true)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setMega(false)}
              onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMega(false)}
            >
              <button
                type="button"
                aria-expanded={mega}
                aria-controls="mega-panel"
                data-lit={lit === "products" || undefined}
                onPointerEnter={() => setHovered("products")}
                onClick={(e) => {
                  // A mouse has already opened it by hovering.
                  const hovering = e.detail > 0 && matchMedia("(hover: hover)").matches;
                  setMega(hovering || !mega);
                }}
              >
                Products
                <svg viewBox="0 0 12 8" width="12" height="8" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M1 1.500 6 6.500l5-5" /></svg>
              </button>
              <div className="mega-panel" id="mega-panel">
                <div className="wrap">
                  {products.map((p) => (
                    <a key={p.slug} href="#contact" data-product={p.name}>
                      <span><Image src={p.image} alt="" fill sizes="240px" /></span>
                      {p.name}
                    </a>
                  ))}
                  <p>
                    Not sure which one you need? <Link href="/#finder">Find your grade</Link> or <Link href="/#products">see all products</Link>
                  </p>
                </div>
              </div>
            </div>
            {links.map((l) => (
              <Link key={l.section} href={`/#${l.section}`} data-lit={lit === l.section || undefined} onPointerEnter={() => setHovered(l.section)}>{l.label}</Link>
            ))}
          </nav>

          <div className="header-side">
            <a className="call" href={`tel:${site.phone}`} aria-label={`Call ${site.phoneLabel}`}>{phoneIcon}</a>
            <a className="btn blue quote" href="#contact">Get a quote<i aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="3"><path d="M6 18 18 6M8 6h10v10" /></svg></i></a>
            <button type="button" className="menu" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
              <i /><i />
            </button>
          </div>
        </div>

        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile" data-lenis-prevent>
          <div className="mobile-products">
            {products.map((p) => (
              <a key={p.slug} href="#contact" data-product={p.name}>
                <span><Image src={p.image} alt="" fill sizes="64px" /></span>
                {p.name}
              </a>
            ))}
          </div>
          <div className="mobile-links">
            {links.map((l) => <Link key={l.section} href={`/#${l.section}`}>{l.label}</Link>)}
          </div>
          <div className="actions">
            <a className="btn blue" href="#contact">Get a quote</a>
            <a className="btn outline" href={`tel:${site.phone}`}>Call {site.phoneLabel}</a>
          </div>
        </nav>
      </header>
    </>
  );
}
