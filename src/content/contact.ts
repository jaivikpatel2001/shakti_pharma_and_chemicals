import { sample } from "@/lib/sample";

export const contact = {
  title: "Contact us",
  lead: "Tell us the product, grade, quantity and destination, and your question will reach the right person sooner.",
  hours: sample("Monday to Saturday, 10:00 to 19:00, India (UTC+5:30)"),
  /** The keys are used in links, as in /contact?about=quote. */
  subjects: {
    quote: "Quote request",
    documents: "Document request",
    partnership: "Supply agreement or custom work",
    supplier: "Offer a material to us",
    visit: "Site visit or audit",
    other: "Something else",
  },
};
