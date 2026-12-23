import { sample } from "../lib/sample";
import { environment } from "./environment";

/**
 * Company facts used across the whole site.
 * A value inside sample() was made up. Replace it here and every header, footer, button and link picks it up.
 */
export const site = {
  name: "Shakti Pharma & Chemicals",
  url: environment.url,
  description:
    "Pharmaceutical raw materials, made in our own plant or sourced from qualified makers: active ingredients, excipients, intermediates and solvents.",

  /** While true: photos are tagged as stand-ins, the footer says the details are samples, search engines are kept out. */
  draft: true,

  /** Samples that can reach nobody: .example is reserved, and no Indian line starts with zeros. */
  email: sample("hello@shaktipharma.example"),
  phone: sample("+91 265 000 5678"),
  whatsapp: environment.whatsapp,
  address: sample("204 Sample Business Park, Vadodara 390000, Gujarat, India"),
  social: [
    { label: "LinkedIn", href: sample("https://www.linkedin.com/") },
    { label: "YouTube", href: sample("https://www.youtube.com/") },
  ],
};

/** Search engines may list the live website once it holds real facts, and never the staging one. */
export const searchable = environment.name === "production" && !site.draft;

const enquiryFields = "Product or CAS number:\nGrade or specification:\nQuantity:\nDestination country:\nCompany:\n";

/** Opens a prefilled email. Until the company supplies an address it goes to the sample one, which reaches nobody. */
export const mailto = (subject: string, body = enquiryFields) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Until NEXT_PUBLIC_WHATSAPP_NUMBER is set WhatsApp asks the visitor to pick a contact. */
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  `Hello ${site.name}, I have an enquiry about `,
)}`;
