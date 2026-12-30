import { site } from "@/lib/site";

const items = [
  "Special pricing on bulk and wholesale orders",
  "PVC cable compound from 100 kg minimum order",
  "Lead-free and FRLS grades, made in Bawana, Delhi",
  "Flame retardant grades delivered in 7 days",
  "Custom OEM compounding & colour matching",
  "Every batch tested before release",
  `Direct factory supply · ${site.phoneLabel}`,
];

/** Continuously scrolling announcement bar placed directly below the hero banner. */
export function Ticker() {
  return (
    <aside className="ticker" aria-label="Announcements">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined}>
            {items.map((text) => (
              <li key={text}>
                <span>{text}</span>
                <i aria-hidden="true" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </aside>
  );
}
