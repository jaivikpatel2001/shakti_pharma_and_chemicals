/**
 * All homepage copy and images.
 *
 * `sample: true` marks realistic stand-in facts. The page labels them "Sample data" while the site is a draft.
 * Text in [square brackets] is waiting on the company and is never filled with a sample: certificates, approvals,
 * inspections. `npm run check:content` lists both and fails until none are left.
 * Everything else describes what a thing is, not what this company has achieved.
 */

export type Photo = { src: string; alt: string };

/** Unsplash stand-ins (free licence). Replace `src` with "/images/..." once the company supplies photos. */
const standIn = (id: string, alt: string, width = 1600): Photo => ({
  // Kept small: the image resizer gives up on a remote photo after 7 seconds.
  src: `https://images.unsplash.com/photo-${id}?w=${width}&q=75&fm=jpg&fit=max`,
  alt,
});

export const hero = {
  lines: ["Medicine begins", "with its materials."],
  text: "Active ingredients, excipients, intermediates and solvents for the companies that make medicines.",
  /** True while the moving pictures are the 3D stand-in from asset-source/render. Set it to false for the final film. */
  standIn: true,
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
  end: "Made from the molecule up.",
};

export const introduction = {
  title: "We make the ingredients behind the medicine.",
  body: "Our customers need the same material, batch after batch, with the paperwork to prove it. That is the whole of our work.",
  sample: true,
  image: standIn("1745420052756-1b1c294a6420", "Laboratory analyst in protective clothing handling a sample"),
};

export const products = {
  title: "What we make",
  items: [
    {
      id: "apis",
      name: "Active ingredients",
      headline: "The part that treats.",
      text: "The compounds that give a medicine its effect.",
      examples: ["Paracetamol", "Metformin hydrochloride", "Ibuprofen"],
      sample: true,
      image: standIn("1581091013158-5c7184f43b62", "Gloved hand weighing a sample on an analytical balance"),
    },
    {
      id: "excipients",
      name: "Excipients",
      headline: "The part that holds it together.",
      text: "The materials that carry, bind, protect and release the active ingredient.",
      examples: ["Microcrystalline cellulose", "Lactose monohydrate", "Magnesium stearate"],
      sample: true,
      image: standIn("1593095948071-474c5cc2989d", "Scoop resting in fine white powder"),
    },
    {
      id: "intermediates",
      name: "Intermediates",
      headline: "The step before.",
      text: "The compounds formed on the way to an active ingredient.",
      examples: ["4-Aminophenol", "Dicyandiamide", "Isobutylbenzene"],
      sample: true,
      image: standIn("1758426637739-fcb6eea3f4d8", "Rows of stoppered glass reagent bottles"),
    },
    {
      id: "solvents",
      name: "Solvents",
      headline: "The liquid behind the reaction.",
      text: "Liquids for reaction, extraction, crystallisation and cleaning.",
      examples: ["Isopropyl alcohol", "Acetone", "Ethyl acetate"],
      sample: true,
      image: standIn("1532094349884-543bc11b234d", "Clear laboratory glassware holding a colourless liquid"),
    },
    {
      id: "specialty",
      name: "Specialty ingredients",
      headline: "For formulas that need something different.",
      text: "Biological and custom materials for less common formulations.",
      examples: ["Papain", "Bromelain", "Serratiopeptidase"],
      sample: true,
      image: standIn("1710857389305-5cba9211033f", "Pale granular material spread on a grey surface"),
    },
  ],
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
  note: "[Equipment, capacity and process details to confirm]",
  steps: [
    {
      name: "Raw material",
      text: "Incoming materials are identified, sampled and held until they are approved for use.",
      image: standIn("1643625757115-a712ca47a3af", "Liquid being poured into a glass beaker of white powder"),
    },
    {
      name: "Processing",
      text: "Reaction, separation, drying and sizing, with the critical steps monitored and recorded.",
      image: standIn("1513828646384-e4d8ec30d2bb", "Stainless steel vessel surrounded by process pipework"),
    },
    {
      name: "Testing",
      text: "Samples from the batch are tested against its specification.",
      image: standIn("1732690233982-1d4567384ea1", "Gloved hand loading a sample into a laboratory instrument"),
    },
    {
      name: "Release",
      text: "The batch record is reviewed, and only then is the batch packed and dispatched.",
      image: standIn("1587293852726-70cdb56c2866", "Palletised goods stacked on tall warehouse racking"),
    },
  ],
};

/** Replace each value with a verified number, then delete its `sample` flag. */
export const figures: { label: string; value: number; sample?: boolean }[] = [
  { label: "Years in business", value: 18, sample: true },
  { label: "Manufacturing sites", value: 2, sample: true },
  { label: "Product categories", value: 5 },
  { label: "Markets supplied", value: 24, sample: true },
  { label: "Tonnes made each year", value: 1200, sample: true },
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
    { name: "Regulatory standards", text: "[Certificates, licences and inspection history to confirm]" },
  ],
  documents: [
    { name: "Certificate of analysis", text: "Test results for one batch" },
    { name: "Specification", text: "The limits a batch is tested against" },
    { name: "Safety data sheet", text: "Hazards, handling, storage and transport" },
    { name: "Method of analysis", text: "How each test is carried out" },
    { name: "Stability data", text: "Evidence behind the retest date or shelf life" },
    { name: "Regulatory filing status", text: "Drug master file or CEP, where one exists" },
  ],
  documentsNote: "Documents vary by product. [Available documents to confirm]",
};

export const research = {
  title: "From bench to batch",
  text: "A process that works in a flask still has to work in a vessel. Research and development is how it gets there.",
  topics: [
    { name: "Process development", text: "Finding a route that is safe, repeatable and economical at scale." },
    { name: "Analytical development", text: "Building the methods that prove identity, purity and strength." },
    { name: "Technology transfer", text: "Moving a process from laboratory to plant without changing the result." },
  ],
  note: "[R&D team, equipment and projects to confirm]",
  image: standIn("1581093577421-f561a654a353", "Researcher working at a brightly lit laboratory bench"),
  detail: standIn("1599727277757-3f54e54ea618", "Capped sample vials lined up on a laboratory bench"),
};

export const sustainability = {
  title: "How we make it matters as much as what we make.",
  topics: [
    { name: "Water and waste", text: "Spent solvent is recovered and distilled for reuse.", sample: true },
    { name: "Energy", text: "Heat from one process step warms the next.", sample: true },
    { name: "Community", text: "Apprenticeships for people who live near our sites.", sample: true },
  ],
};

/** x and y are the region's centre on public/images/world.svg, in percent. */
export const global = {
  title: "Where we supply",
  text: "Choose a region to see the countries we supply.",
  regions: [
    { name: "South Asia", countries: "India, Nepal, Sri Lanka, Bangladesh", sample: true, x: 69.6, y: 42.1 },
    { name: "South-East Asia", countries: "Vietnam, Thailand, Indonesia, Philippines", sample: true, x: 79.4, y: 49.6 },
    { name: "Middle East", countries: "United Arab Emirates, Saudi Arabia, Jordan, Oman", sample: true, x: 60.4, y: 39.1 },
    { name: "Africa", countries: "Kenya, Nigeria, Egypt, Ghana", sample: true, x: 52.7, y: 56.4 },
    { name: "Europe", countries: "Germany, Spain, Italy, Poland", sample: true, x: 50.7, y: 21.2 },
    { name: "Americas", countries: "Brazil, Mexico, Colombia, Peru", sample: true, x: 21.4, y: 49.6 },
  ],
};

/** Suggested topics, not published articles. */
export const insights = {
  title: "Insights for buyers",
  image: standIn("1742137587512-1276fbcf973c", "Laboratory glassware and reagent bottles in low light"),
  items: [
    { title: "What to read first on a certificate of analysis", text: "The lines that tell you whether a batch fits your specification." },
    { title: "Drug master files, explained for procurement teams", text: "What a DMF covers, who can read it and when you need one." },
    { title: "Choosing an excipient grade", text: "Questions to settle with your supplier before the first trial batch." },
  ],
};

export const finalCta = {
  title: "Tell us what you are making.",
  routes: [
    { name: "Request a quote", text: "Send a product, grade, quantity and destination.", subject: "Quote request" },
    { name: "Request documents", text: "Ask for the papers your approval process needs.", subject: "Document request" },
    { name: "Discuss a partnership", text: "Talk about supply agreements or custom work.", subject: "Partnership enquiry" },
  ],
};
