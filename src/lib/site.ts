export const site = {
  name: "Aim Plastic",
  url: "https://www.aim-plastic.com",
  phone: "+918860714883",
  phoneLabel: "+91 88607 14883",
  whatsapp: "918860714883",
  email: "aimplastic2006@gmail.com",
  address: "Plot No N-98, DSIIDC Industrial Area, Sector 5, Bawana, New Delhi 110039",
  map: "https://maps.google.com/?q=Plot%20No%20N-98%2C%20DSIIDC%20Industrial%20Area%2C%20Sector%205%2C%20Bawana%2C%20New%20Delhi%20110039",
  hours: "10:00 AM to 6:00 PM",
  facebook: "https://www.facebook.com/119796157769889/",
};

export type Product = {
  slug: string;
  name: string;
  title: string;
  short: string;
  intro: string[];
  /** Full-width banner, and the line shown over it on the homepage. */
  banner: string;
  headline: string;
  image: string;
  imageAlt: string;
  ground: string;
  ink: string;
  properties: { name: string; text: string }[];
  gradesTitle: string;
  grades: { name: string; text: string }[];
  uses: string[];
  trade?: { label: string; value: string }[];
};

export const products: Product[] = [
  {
    slug: "pvc-compound-manufacturer",
    name: "PVC compound",
    title: "PVC compound manufacturer in Delhi",
    short:
      "Rigid and flexible PVC compounds in ready-to-feed granules, for cables, pipes, footwear, automotive parts and packaging.",
    intro: [
      "PVC compound is PVC resin blended with stabilisers, plasticisers, lubricants, fillers and colour, then supplied as uniform granules. Change the blend and the same resin becomes a stiff pipe or a soft shoe sole.",
      "We make both rigid and flexible grades at our Bawana unit, and adjust hardness, flexibility and colour to suit your product and your machine.",
    ],
    banner: "/img/banner/pvc-compound.jpg",
    headline: "PVC compound for pipes, profiles and more",
    image: "/img/pvc-compound.jpg",
    imageAlt: "White PVC granules in front of white PVC pipes",
    ground: "#0b55c9",
    ink: "#ffffff",
    properties: [
      { name: "Thermal stability", text: "Holds its properties through processing and in service." },
      { name: "Tensile strength", text: "Formulated for the mechanical load of the finished part." },
      { name: "Chemical resistance", text: "Resists many acids, alkalis and salts, depending on the grade." },
      { name: "Even processing", text: "Uniform granules feed steadily in extrusion and injection moulding." },
    ],
    gradesTitle: "Granules by application",
    grades: [
      { name: "Rigid", text: "Pipes, fittings, profiles and construction products." },
      { name: "Flexible", text: "Hoses, tubes and other soft products." },
      { name: "Footwear", text: "Slippers, sandals and shoe soles in a range of hardness levels." },
      { name: "Transparent", text: "High-clarity granules for clear sheets, profiles and tubing." },
      { name: "Rubberised", text: "Rubber-like feel for seals, gaskets, grips and jacketing." },
    ],
    uses: ["Cable and wire", "Pipes and fittings", "Footwear", "Automotive components", "Hoses and tubes", "Packaging"],
  },
  {
    slug: "lead-free-pvc-compound",
    name: "Lead-free PVC compound",
    title: "Lead-free PVC compound",
    short:
      "PVC compound formulated without lead-based stabilisers, for products and markets where lead is restricted.",
    intro: [
      "PVC needs a heat stabiliser to survive processing. Older recipes used lead salts for this. Lead-free compound replaces them with alternative stabiliser systems, such as calcium-zinc.",
      "Tell us the regulation or customer specification you have to meet and we will discuss a suitable formulation and the test documents you need with it.",
    ],
    banner: "/img/banner/lead-free.jpg",
    headline: "Lead-free PVC compound for restricted markets",
    image: "/img/lead-free.jpg",
    imageAlt: "A heap of white PVC granules",
    ground: "#0a7048",
    ink: "#ffffff",
    properties: [
      { name: "No lead stabilisers", text: "The stabiliser system is chosen to keep lead out of the recipe." },
      { name: "Heat stability", text: "Stabilised for the temperatures of extrusion and moulding." },
      { name: "Clean colour", text: "A good base for white, natural and coloured products." },
      { name: "Familiar processing", text: "Supplied as granules for standard PVC machinery." },
    ],
    gradesTitle: "Where to specify it",
    grades: [
      { name: "Wire and cable", text: "Insulation and sheathing for lead-restricted markets." },
      { name: "Moulded parts", text: "Plugs, grips and components handled every day." },
      { name: "Profiles and tubes", text: "Extruded products where buyers ask for lead-free material." },
    ],
    uses: ["Export cables", "Appliance cords", "Moulded plugs", "Profiles", "Flexible tubes", "Consumer goods"],
  },
  {
    slug: "pvc-cable-compound",
    name: "PVC cable compound",
    title: "PVC cable compound",
    short:
      "Insulation and sheathing grades for power, control, communication and house wiring cables, tested before release.",
    intro: [
      "Our cable compound is extruded around the conductor as insulation, or over the cores as an outer sheath. It is made on twin-screw extruders so every granule carries the same mix.",
      "Each compound is tested for electrical resistivity, tensile strength, elongation and thermal stability before release.",
    ],
    banner: "/img/banner/cable.jpg",
    headline: "PVC cable compound, tested before release",
    image: "/img/cable.jpg",
    imageAlt: "Armoured cable lying on white, black and red PVC cable compound",
    ground: "#17191d",
    ink: "#ffffff",
    properties: [
      { name: "Electrical insulation", text: "Good dielectric properties and electrical resistance." },
      { name: "Flexibility", text: "Bends and installs without cracking in flexible grades." },
      { name: "Abrasion resistance", text: "Stands up to handling and normal mechanical stress." },
      { name: "Moisture resistance", text: "Protects the cores under suitable service conditions." },
    ],
    gradesTitle: "Cable grades",
    grades: [
      { name: "Insulation", text: "The layer directly around the conductor." },
      { name: "Sheathing", text: "The outer cover against moisture, abrasion and handling." },
      { name: "Flexible", text: "Appliance cables and flexible wires." },
      { name: "Heat resistant (HR)", text: "For cables that need a higher temperature rating." },
      { name: "Industrial", text: "Strength and insulation for industrial cables." },
      { name: "Coloured", text: "Red, yellow, blue, green, black, white and custom shades." },
    ],
    uses: ["House wiring", "Power cables", "Control cables", "Communication cables", "Submersible cables", "Appliance cables"],
    trade: [
      { label: "Minimum order", value: "100 kg" },
      { label: "Supply ability", value: "5,000 kg a month" },
      { label: "Delivery time", value: "10 days" },
    ],
  },
  {
    slug: "flame-retardant-pvc-compound",
    name: "Flame retardant PVC compound",
    title: "Flame retardant PVC compound",
    short:
      "FR and FRLS grades that resist the spread of flame, with low-smoke options for buildings and public spaces.",
    intro: [
      "In a fire, ordinary PVC insulation gives off thick black smoke and hydrochloric acid gas. FRLS compound combines flame retardants with smoke suppressants to slow the spread of fire and cut the smoke.",
      "Each batch is tested for flame retardancy and smoke density, and packed in moisture-resistant containers with its technical and safety details.",
    ],
    banner: "/img/banner/flame-retardant.jpg",
    headline: "Flame retardant PVC that slows fire and smoke",
    image: "/img/flame-retardant.jpg",
    imageAlt: "Close view of white flame retardant PVC granules",
    ground: "#b3201b",
    ink: "#ffffff",
    properties: [
      { name: "Flame retardancy", text: "Helps resist flame propagation under specified test conditions." },
      { name: "Low smoke", text: "FRLS grades emit less smoke than ordinary PVC." },
      { name: "Batch testing", text: "Flame retardancy and smoke density are checked batch by batch." },
      { name: "Easy to run", text: "Pellets for extrusion and injection moulding." },
    ],
    gradesTitle: "FR grades",
    grades: [
      { name: "General purpose FRLS", text: "For construction applications." },
      { name: "Insulation and sheathing", text: "For concealed and building wiring." },
      { name: "High performance", text: "For mass transit and public buildings." },
      { name: "Zero halogen (ZHFR)", text: "A halogen-free alternative to PVC, also in our range." },
      { name: "Custom", text: "Made to meet a specific regulatory requirement." },
    ],
    uses: ["Building wires", "Concealed wiring", "Metro and mass transit", "Public buildings", "Control cables", "Construction"],
    trade: [
      { label: "Minimum order", value: "250 kg" },
      { label: "Supply ability", value: "2,000 kg a day" },
      { label: "Delivery time", value: "7 days" },
    ],
  },
  {
    slug: "oem-pvc-compounding",
    name: "OEM PVC compounding",
    title: "OEM PVC compounding",
    short:
      "Your formulation, hardness and shade, compounded at our plant and supplied batch after batch.",
    intro: [
      "Bring us a recipe, a sample or just the part you need to make. We work out the compound with you, then produce it in the volume you need.",
      "Our in-house masterbatch capacity means colour and compound come from the same place, so there is one supplier to talk to.",
    ],
    banner: "/img/banner/oem.jpg",
    headline: "Your PVC formulation, compounded by us",
    image: "/img/oem.jpg",
    imageAlt: "Heaps of red, yellow, green and blue granules",
    ground: "#ffc21a",
    ink: "#17191d",
    properties: [
      { name: "Custom formulation", text: "Hardness, flexibility, colour and additives set to your specification." },
      { name: "Colour matching", text: "Compound and masterbatch developed together." },
      { name: "Consistent batches", text: "Precise dosing and twin-screw mixing keep repeat orders alike." },
      { name: "Application support", text: "We help you choose the grade for your process." },
    ],
    gradesTitle: "How a project runs",
    grades: [
      { name: "Share the requirement", text: "Application, target properties, quantity and a sample if you have one." },
      { name: "Agree the formulation", text: "We recommend a compound and discuss the specification." },
      { name: "Try it on your machine", text: "Check processing and the finished part before a bulk order." },
      { name: "Regular supply", text: "The approved compound is produced for your repeat orders." },
    ],
    uses: ["Cable makers", "Footwear brands", "Pipe and hose makers", "Automotive suppliers", "Profile extruders", "Moulders"],
  },
];

export const faqs = [
  { q: "What do you manufacture?", a: "PVC cable compound, PVC granules, transparent granules, flame retardant grades and masterbatch. We also supply calcium carbonate powder." },
  { q: "How is the price decided?", a: "It depends on the grade, specification and order quantity. Share these with us and we will quote accordingly. Bulk and wholesale orders get special pricing." },
  { q: "How do I choose the right compound?", a: "Tell us the application and the properties you need. We will recommend a compound or granule grade, and the right masterbatch to go with it." },
  { q: "Do you test your compounds?", a: "Yes. Manufactured products are tested, and we use fine-grade raw materials to keep results consistent." },
  { q: "Is material available right now?", a: "Availability varies by grade, so please send your grade and quantity first." },
  { q: "What are your working hours?", a: "10:00 AM to 6:00 PM. Call or message us during these hours for the quickest reply." },
];
