import Image from "next/image";

const photos = [
  { name: "Cable compound", image: "/img/gallery/cable-sample.jpg", ratio: "3 / 2" },
  { name: "Coloured granules", image: "/img/gallery/colour-mix.jpg", ratio: "1 / 1" },
  { name: "White compound", image: "/img/gallery/white-wood.jpg", ratio: "4 / 5" },
  { name: "Red masterbatch", image: "/img/red-granules.jpg", ratio: "3 / 2" },
  { name: "Colour range", image: "/img/gallery/colour-jars.jpg", ratio: "3 / 4" },
  { name: "Transparent granules", image: "/img/transparent.jpg", ratio: "4 / 5" },
  { name: "Flame retardant", image: "/img/flame-retardant.jpg", ratio: "1 / 1" },
  { name: "Custom colours", image: "/img/banner/oem.jpg", ratio: "4 / 5" },
  { name: "Clear granules", image: "/img/gallery/clear-tray.jpg", ratio: "1 / 1" },
  { name: "Lead-free compound", image: "/img/lead-free.jpg", ratio: "3 / 2" },
  { name: "Crystal granules", image: "/img/gallery/crystal.jpg", ratio: "4 / 5" },
  { name: "Cable and compound", image: "/img/cable.jpg", ratio: "1 / 1" },
  { name: "Semi-clear granules", image: "/img/gallery/semi-clear.jpg", ratio: "4 / 5" },
  { name: "OEM colours", image: "/img/oem.jpg", ratio: "4 / 5" },
  { name: "Calcium carbonate", image: "/img/calcium-carbonate.jpg", ratio: "1 / 1" },
  { name: "Fine white granules", image: "/img/gallery/fine-white.jpg", ratio: "3 / 2" },
];

/** Photo wall. Neighbouring columns travel in opposite directions as the page scrolls. */
export function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="wrap"><h2 data-title>Our products, up close</h2></div>
      <div className="gallery-wall">
        {[0, 1, 2, 3].map((column) => (
          <ul key={column} data-lift={column % 2 ? "down" : "up"}>
            {photos.filter((_, i) => i % 4 === column).map((p) => (
              <li key={p.name} style={{ aspectRatio: p.ratio }}>
                <Image src={p.image} alt={p.name} fill sizes="(max-width: 900px) 48vw, 25vw" />
                <span aria-hidden="true">{p.name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
