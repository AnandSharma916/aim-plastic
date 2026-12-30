import { products } from "@/lib/site";

const steps = products.find((p) => p.slug === "oem-pvc-compounding")!.grades;
const traded = products.filter((p) => p.trade);

/** How an order runs, with the published order terms. All text comes from site.ts. */
export function Ordering() {
  return (
    <section className="ordering" id="ordering">
      <div className="wrap">
        <div className="ordering-side">
          <h2 data-title>From first message to regular supply</h2>
          <div className="terms" data-reveal>
            {traded.map((p) => (
              <div key={p.slug}>
                <h3>{p.name}</h3>
                <dl>
                  {p.trade!.map((t) => (
                    <div key={t.label}><dt>{t.label}</dt><dd>{t.value}</dd></div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
          <p>For other grades, send us the quantity and we will confirm the terms.</p>
          <a className="btn blue" href="#contact">Start an order</a>
        </div>
        <ol>
          <li className="rail" aria-hidden="true"><i data-draw /></li>
          {steps.map((s) => (
            <li key={s.name}><div data-rise="right"><h3>{s.name}</h3><p>{s.text}</p></div></li>
          ))}
        </ol>
      </div>
    </section>
  );
}
