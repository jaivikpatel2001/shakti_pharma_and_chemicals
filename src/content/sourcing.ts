import { sample } from "@/lib/sample";
import { standIn } from "./photo";

/** Practice described here follows ICH Q7, section 17 (agents, brokers, traders and distributors). The company still has to sign it off. */
export const sourcing = {
  title: "We know who made it.",
  lead: "Materials we do not make ourselves come from makers we have checked. The maker's name stays on the paperwork.",
  image: standIn("1664382953403-fc1ac77073a0", "Two people walking down a warehouse aisle, one of them holding a clipboard"),
};

export const reasons = {
  title: "When we source instead of make",
  items: [
    { name: "The process belongs to someone else.", text: "Some materials need equipment, fermentation or a licence that sits with a specialist." },
    { name: "You need a second source.", text: "A product with one maker stops when that maker stops. We look for another that meets the same specification." },
    { name: "You need many materials at once.", text: "One order and one set of papers can cover materials from several makers." },
  ],
};

export const approval = {
  title: "How a maker gets approved",
  text: "Price is the last question. These come first.",
  steps: [
    { name: "Ask", text: "The maker fills in a questionnaire about its site, process, licences and inspection history." },
    { name: "Read", text: "We compare its specification, test methods and certificates with the pharmacopoeia and with what you need." },
    { name: "Test", text: "Samples from more than one batch go to a laboratory. The results have to match the maker's own." },
    { name: "Audit", text: "The site is assessed, in person or on paper, depending on the risk of the material." },
    { name: "Agree", text: "A quality agreement says who tests, who keeps records and who tells whom when something changes." },
    { name: "Review", text: "Every delivery, complaint and change counts. Approval can be withdrawn." },
  ],
  note: sample("60 approved makers in nine countries. Those for active ingredients are audited every three years."),
};

/** From ICH Q7, 17.20 and 17.61. */
export const papers = {
  title: "The trail does not stop with us",
  text: "When a material changes hands, its history is the first thing to get lost. We pass it on.",
  sides: [
    { name: "What you receive", items: ["Name and address of the original manufacturer", "The manufacturer's own batch number", "The manufacturer's certificate of analysis", "Retest or expiry date"] },
    { name: "What we keep", items: ["Purchase orders and receipts", "Bills of lading and transport records", "Where every part of a batch went", "Complaints, returns and recalls"] },
  ],
  source: "Follows section 17 of ICH Q7, the international guideline on good manufacturing practice for active ingredients.",
};

export const makers = {
  title: "Do you make something we should know about?",
  text: "We are open to new makers of active ingredients, excipients, intermediates, solvents and enzymes. Tell us:",
  points: ["The material, its CAS number and grade", "Where it is made, and by whom", "Yearly capacity and usual pack size", "Licences and certificates, with numbers"],
};
