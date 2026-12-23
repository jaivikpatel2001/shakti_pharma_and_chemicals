/**
 * Homepage copy and images. Products come from catalogue.ts and articles from insights.ts.
 *
 * The same rules hold for every file in this folder:
 * sample("...") marks one value that was made up, `sample: true` a whole block. Certificates carry numbers that start with
 * SAMPLE, so nobody can take them for real ones. `npm run check:content` lists them all and fails until none are left.
 * Everything else describes what a thing is, not what this company has achieved.
 */

import { sample } from "@/lib/sample";
import { draftOnly, made } from "./photo";

export const hero = {
  lines: ["Medicine begins", "with its materials."],
  text: "Active ingredients, excipients, intermediates and solvents. Made in our own plant or sourced from qualified makers.",
  opening: "White powder shaped like a snowy mountain range against a navy background",
  scenes: [
    { title: "These are not mountains.", still: "dish", alt: "The same powder seen from further back: a small heap in a steel dish" },
    { title: "Every grain is a crystal.", still: "crystals", alt: "The powder up close: a mass of small, sharp-edged white crystals" },
    {
      title: "Purity is order.",
      text: "As a crystal grows, matching molecules lock into place and most impurities are left behind.",
      still: "lattice",
      alt: "Paracetamol molecules packed in the repeating zigzag of their crystal",
    },
  ],
  end: "Checked down to the molecule.",
};

export const introduction = {
  title: "We supply the materials behind the medicine.",
  body: "Medicine makers need the same material, batch after batch, with the paperwork to prove it. Making it, finding it and delivering it is the whole of our work.",
  image: made("introduction/home-introduction-material", "Gloved hand levelling white powder in a steel tray with a straight edge"),
};

/** The two ways a material reaches a customer. Drawn as the two colours of the logo running into one. */
export const routes = {
  title: "Some we make. Some we source. All of it is checked.",
  stops: [
    { name: "Made by us", text: "Our own plant takes a material from reaction to packed drum.", href: "/manufacturing", link: "How a batch is made" },
    { name: "Sourced for you", text: "Other materials come from makers whose site, process and papers we have checked.", href: "/sourcing", link: "How we choose a maker" },
    { name: "One release check", text: "Identity, results, labels and seals are checked before anything leaves for you, in India or abroad.", href: "/supply", link: "How it reaches you" },
  ],
  note: sample("About a third of our range is made in our own plant. The rest comes from approved makers."),
};

/** Paracetamol, drawn from its published crystal structure. Shown as an example of an active ingredient. */
export const molecule = {
  title: "Twenty atoms, one medicine.",
  text: "This is paracetamol. Pick a part of the molecule to see what it does.",
  alt: "Ball-and-stick model of a paracetamol molecule: a ring of six carbon atoms with a hydroxyl group at one end and an amide group at the other",
  parts: [
    { id: "ring", name: "Ring", text: "Six carbon atoms in a flat ring. It keeps the molecule rigid." },
    { id: "hydroxyl", name: "Hydroxyl group", text: "One oxygen and one hydrogen. It bonds to the next molecule in the crystal." },
    { id: "amide", name: "Amide group", text: "Nitrogen, carbon, oxygen and hydrogen. It holds the other end of that bond." },
  ],
  source: "Drawn from published crystal data: Crystallography Open Database, entry 2007205. Shown as an example of an active ingredient.",
} as const;

export const manufacturing = {
  title: "From raw material to release",
  note: sample("Twelve reactors, 40,000 litres in all, and about 300 tonnes a year."),
  steps: [
    {
      name: "Raw material",
      text: "Incoming materials are identified, sampled and held until they are approved for use.",
      image: draftOnly("manufacturing/home-manufacturing-raw-material", "Open drum of white powder in front of a row of closed drums"),
    },
    {
      name: "Processing",
      text: "Reaction, separation, drying and sizing, with the critical steps monitored and recorded.",
      image: draftOnly("manufacturing/home-manufacturing-processing", "Stainless steel reactor with a round sight glass, seen from below"),
    },
    {
      name: "Testing",
      text: "Samples from the batch are tested against its specification.",
      image: made("manufacturing/home-manufacturing-testing", "Gloved hand placing a glass vial in a round sample tray"),
    },
    {
      name: "Release",
      text: "The batch record is reviewed, and only then is the batch packed and dispatched.",
      image: draftOnly("manufacturing/home-manufacturing-release", "Row of closed white drums beside an open loading door"),
    },
  ],
};

/** Behind the figures: day in the light theme, night in the dark one. */
export const site = {
  day: draftOnly("glance/home-facility-day", "Long white factory building with a taller navy block, in morning light"),
  night: draftOnly("glance/home-facility-night", "The same factory building at night with its windows lit"),
};

export const figures: { label: string; value: number }[] = [
  { label: "Years in business", value: sample(28) },
  { label: "Product categories", value: 5 },
  { label: "Manufacturing sites", value: sample(1) },
  { label: "Approved makers", value: sample(60) },
  { label: "Countries supplied", value: sample(22) },
];

export const quality = {
  title: "A clean result has one peak.",
  text: "In a chromatography test, each substance in a sample shows up as its own peak. A pure sample shows one.",
  chart: "Illustrative chromatogram: a flat line, one tall narrow peak, then a flat line again",
  topics: [
    { name: "Quality assurance", text: "The system around the work: procedures, training, change control, deviations and audits." },
    { name: "Quality control", text: "The checks on the work: sampling and testing of incoming materials, in-process samples and finished batches." },
    { name: "Testing", text: "Identity, assay, impurities, moisture, particle size and residual solvents, as each specification requires." },
    { name: "Documentation and traceability", text: "A record that links a finished batch back to its materials, equipment and people." },
    { name: "Regulatory standards", text: sample("Drug licence SAMPLE-1001, GMP certificate SAMPLE-1002 and ISO 9001 certificate SAMPLE-1003.") },
  ],
  documents: [
    { name: "Certificate of analysis", text: "Test results for one batch" },
    { name: "Specification", text: "The limits a batch is tested against" },
    { name: "Safety data sheet", text: "Hazards, handling, storage and transport" },
    { name: "Method of analysis", text: "How each test is carried out" },
    { name: "Stability data", text: "Evidence behind the retest date or shelf life" },
    { name: "Regulatory filing status", text: "Drug master file or CEP, where one exists" },
  ],
  documentsNote: "Documents vary by product. " + sample("We send the first three with every quotation, and the others on request."),
};

export const research = {
  title: "From bench to batch",
  text: "A process that works in a flask still has to work in a vessel. Research and development is how it gets there.",
  topics: [
    { name: "Process development", text: "Finding a route that is safe, repeatable and economical at scale." },
    { name: "Analytical development", text: "Building the methods that prove identity, purity and strength." },
    { name: "Technology transfer", text: "Moving a process from laboratory to plant without changing the result." },
  ],
  note: sample("Eight chemists, a development laboratory and a pilot line up to 100 litres."),
  crystals: {
    open: made("innovation/home-innovation-crystals-open", "Fans of fine crystals, bright blue and white"),
    crossed: made("innovation/home-innovation-crystals-crossed", "The same crystals with most of the fans turned dark"),
    label: "Turn the filter",
    note: "Illustration of crystals under a polarised light microscope. Each fan goes bright or dark as the filter turns, which shows how its crystals are lined up.",
  },
  image: made("innovation/home-innovation-bench", "Small glass reactor on a laboratory bench with crystals swirling in clear liquid"),
};

export const sustainability = {
  title: "How it is made matters as much as what it is.",
  topics: [
    { name: "Water and waste", text: "What a process uses, what can be recovered, and what has to be treated." },
    { name: "Energy", text: "Heat, steam and cooling, measured for each tonne of product." },
    { name: "Supply chain", text: "The makers we buy from answer the same questions we ask ourselves." },
    { name: "Community", text: "Skills, health and schooling for the people who live near our sites." },
  ],
  note: sample("Target for 2028: 15 percent less water and 10 percent less energy per tonne than in 2024."),
};

/** x and y are the region's centre on public/images/world.svg, in percent. */
export const global = {
  title: "Across India, and abroad",
  text: "We supply plants in India and ship to other countries. Choose a region to find it on the map.",
  regions: [
    { name: "India and South Asia", x: 69.6, y: 42.1 },
    { name: "South-East Asia", x: 79.4, y: 49.6 },
    { name: "Middle East", x: 60.4, y: 39.1 },
    { name: "Africa", x: 52.7, y: 56.4 },
    { name: "Europe", x: 50.7, y: 21.2 },
    { name: "Americas", x: 21.4, y: 49.6 },
  ],
  note: sample("22 countries, with regular shipments from the ports of Mundra and Nhava Sheva."),
};

export const finalCta = {
  title: "Tell us what you are making.",
  routes: [
    { name: "Request a quote", text: "Send a product, grade, quantity and destination.", href: "/contact" },
    { name: "Request documents", text: "Ask for the papers your approval process needs.", href: "/quality#documents" },
    { name: "Discuss a supply agreement", text: "Talk about yearly volumes or custom work.", href: "/contact?about=partnership" },
    { name: "Offer us your material", text: "For makers who want to supply through us.", href: "/sourcing#makers" },
  ],
};
