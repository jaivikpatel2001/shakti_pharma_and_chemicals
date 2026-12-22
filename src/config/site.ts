/**
 * Company facts used across the whole site.
 * Empty strings and samples are facts the company has not supplied yet: fill them in here and
 * every header, footer, button and link picks them up.
 */
export const site = {
  name: "Shakti Pharma & Chemicals",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Active pharmaceutical ingredients, excipients, intermediates and solvents for pharmaceutical manufacturers.",

  /** While true: photos are tagged as stand-ins, unbuilt pages are labelled, search engines are kept out. */
  draft: true,

  /** Samples: example.com belongs to nobody, and the number is all zeros. */
  email: "hello@example.com",
  phone: "+91 00000 00000",
  /** Digits only, with country code. */
  whatsapp: "",
  address: "",
  social: [
    { label: "LinkedIn", href: "" },
    { label: "YouTube", href: "" },
  ],
};

const enquiryFields = "Product or CAS number:\nGrade or specification:\nQuantity:\nDestination country:\nCompany:\n";

/** Opens a prefilled email. Until the company supplies an address it goes to the sample one, which reaches nobody. */
export const mailto = (subject: string, body = enquiryFields) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** Until `site.whatsapp` is set WhatsApp asks the visitor to pick a contact. */
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  `Hello ${site.name}, I have an enquiry about `,
)}`;
