import Image from "next/image";

const capacity = [
  { name: "PVC compound", tonnes: 3000, color: "#0b55c9", ink: "#fff" },
  { name: "PVC masterbatch", tonnes: 1000, color: "#c91f19", ink: "#fff" },
  { name: "PVC transparent granules", tonnes: 1000, color: "#ffc21a", ink: "#17191d" },
];

const facts = [
  { figure: "5,000 t", label: "group capacity a year" },
  { figure: "2016", label: "manufacturing since" },
  { figure: "100 kg", label: "minimum order for cable compound" },
  { figure: "7 to 10 days", label: "delivery, depending on grade" },
];

const range = [
  { name: "Transparent granules", image: "/img/transparent-granules.jpg", text: "High-clarity PVC for sheets, profiles and tubing." },
  { name: "Masterbatch", image: "/img/red-granules.jpg", text: "Colour, black and UV masterbatch." },
  { name: "Calcium carbonate powder", image: "/img/calcium-carbonate.jpg", text: "Filler for plastic processing." },
];

/** Company statement and key figures. */
export function About() {
  return (
    <section className="about" id="about">
      <div className="wrap">
        <h2 data-words>
          Aim Plastic makes, supplies and exports PVC compounds, masterbatch and transparent granules. We buy fine-grade
          raw material, test what we make, and adjust the formulation when your product needs it.
        </h2>
        <div className="about-row">
          <div className="about-photo" data-clip>
            <Image src="/img/transparent.jpg" alt="Transparent PVC granules on a dark table" fill sizes="(max-width: 900px) 92vw, 55vw" data-drift />
          </div>
          <dl data-reveal>
            {facts.map((f) => (
              <div key={f.label}><dt>{f.label}</dt><dd>{f.figure}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/** Yearly capacity, drawn to scale. */
export function Capacity() {
  return (
    <section className="output" id="capacity">
      <div className="wrap">
        <h2 data-title>Group capacity</h2>
        <p><strong data-count="5000">5,000</strong> <span>tonnes a year</span></p>
      </div>
      <ul>
        {capacity.map((c) => (
          <li key={c.name} style={{ flexGrow: c.tonnes, color: c.ink }}>
            <i data-grow style={{ background: c.color }} />
            <strong>{c.tonnes.toLocaleString("en-IN")} t</strong>
            <span>{c.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Materials beyond the five compounds. */
export function Range() {
  return (
    <>
      <h3 className="range-title">Also in our range</h3>
      <div className="range" data-reveal>
        {range.map((r) => (
          <a key={r.name} href="#contact">
            <Image src={r.image} alt="" width={440} height={330} sizes="(max-width: 900px) 40vw, 420px" />
            <div><h4>{r.name}</h4><p>{r.text}</p></div>
          </a>
        ))}
      </div>
    </>
  );
}
