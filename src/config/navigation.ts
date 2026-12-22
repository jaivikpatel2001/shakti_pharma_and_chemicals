export type NavLink = { label: string; href: string; note?: string };
export type NavItem = NavLink & { children?: NavLink[] };

/** Phase 1 links point at homepage sections. Swap each href for its route when that page is built. */
export const navigation: NavItem[] = [
  { label: "About", href: "/#about" },
  {
    label: "Manufacturing",
    href: "/#manufacturing",
    note: "How a batch moves from raw material to release, and the scale behind it.",
    children: [
      { label: "Process", href: "/#manufacturing", note: "The four stages of a batch" },
      { label: "At a glance", href: "/#figures", note: "Facilities, capacity and markets" },
    ],
  },
  {
    label: "Products",
    href: "/#products",
    note: "Raw materials for pharmaceutical manufacturers, in five categories.",
    children: [
      { label: "Active ingredients (APIs)", href: "/#apis", note: "The compounds that do the work" },
      { label: "Excipients", href: "/#excipients", note: "What carries and shapes a dose" },
      { label: "Intermediates", href: "/#intermediates", note: "The steps before an API" },
      { label: "Solvents", href: "/#solvents", note: "For reaction, extraction and cleaning" },
      { label: "Specialty ingredients", href: "/#specialty", note: "Biological and custom materials" },
    ],
  },
  {
    label: "Quality",
    href: "/#quality",
    note: "What sits behind a batch, and the documents you can ask for.",
    children: [
      { label: "Quality system", href: "/#quality", note: "Assurance, control and traceability" },
      { label: "Request documents", href: "/#documents", note: "Build your supplier approval file" },
    ],
  },
  { label: "R&D", href: "/#research" },
  { label: "Sustainability", href: "/#sustainability" },
  { label: "Contact", href: "/#contact" },
];

/** Planned routes. `null` means not built yet; set the path here and every PageLink becomes a real link. */
export const pages: Record<string, string | null> = {
  about: null,
  products: null,
  manufacturing: null,
  quality: null,
  research: null,
  sustainability: null,
  insights: null,
  careers: null,
  privacy: null,
  terms: null,
};
