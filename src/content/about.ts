import { sample } from "@/lib/sample";
import { standIn } from "./photo";

export const about = {
  title: "We supply the people who make medicine.",
  lead: "Active ingredients, excipients, intermediates and solvents, made by us or sourced from makers we have checked.",
  image: standIn("1721352192940-b3430ffb713b", "Technicians in protective clothing working at a long steel table"),
};

export const story = {
  title: "A material is only useful if the next batch is the same.",
  body: [
    "A tablet maker sets up a process around one material. If the powder changes, so does the tablet. That is why our customers judge us on the tenth delivery, not the first.",
    "So we make what we can make well, source the rest from makers we have checked, and keep one set of records for both.",
  ],
  sample: true,
  image: standIn("1602860109338-fbb8ed9b8068", "Row of identical silver storage silos"),
};

export const purpose = {
  image: standIn("1771678039697-be711cc352e0", "Bright white hall with a row of columns"),
  items: [
    { name: "Vision", text: "To be the supplier a quality manager recommends without being asked." },
    { name: "Mission", text: "To make, find and deliver pharmaceutical materials that behave the same way every time, and to prove it on paper." },
  ],
  sample: true,
};

export const promises = {
  title: "How we work",
  items: [
    { name: "We say what we can prove.", text: "If a document does not exist, we tell you that instead of promising it." },
    { name: "We tell you before we change.", text: "A new site, route or supplier can affect your product, so you hear about it first." },
    { name: "We answer with a person.", text: "Technical questions go to someone who works with the material." },
    { name: "We stop when something is wrong.", text: "Anyone on the line can hold a batch until a question is answered." },
  ],
  sample: true,
};

/** Four milestones the company has passed, in an order it still has to confirm. Never add certificates or approvals without proof. */
export const journey = {
  title: "How we got here",
  items: [
    { year: sample("1998"), text: "The company is founded." },
    { year: sample("1999"), text: "Sourcing and supply begin." },
    { year: sample("2008"), text: "Our own manufacturing begins." },
    { year: sample("2013"), text: "The first order leaves for another country." },
  ],
  note: sample("Since 2019 every order carries one set of records, whether we made the material or sourced it."),
};

/** Roles only. Never add a sample name or portrait. */
export const leadership = {
  title: "Who answers for what",
  people: [
    { role: "Managing director", name: sample("Vikram Mehta"), text: "Supply commitments and long-term agreements" },
    { role: "Head of quality", name: sample("Anita Rao"), text: "Batch release, audits and customer complaints" },
    { role: "Head of manufacturing", name: sample("Suresh Iyer"), text: "Production, engineering and safety" },
    { role: "Head of sourcing and supply", name: sample("Neha Kapoor"), text: "Approved makers, orders, storage and transport" },
    { role: "Head of research", name: sample("Farhan Qureshi"), text: "New products, methods and technology transfer" },
  ],
};
