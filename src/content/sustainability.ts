import { sample } from "@/lib/sample";
import { draftOnly, standIn } from "./photo";

export const sustainability = {
  title: "Use less to make the same.",
  lead: "Making chemicals takes water, heat and solvent. The work is to need less of each, clean what is used, and ask the same of the makers we buy from.",
  image: draftOnly("sustainability/home-sustainability-water", "Rings spreading from a drop on a still pool of water"),
};

export const water = {
  title: "Water and waste",
  text: "Water from a process has to be clean before it leaves. Solid waste is sorted by hazard and goes to a handler licensed to take it.",
  note: sample("Our own treatment plant cleans 80 m³ a day. Two licensed handlers take the solid waste."),
  image: standIn("1705708551607-6d22d7993e77", "Two round water treatment tanks seen from above"),
};

export const solvent = {
  title: "One solvent, many batches",
  steps: [
    { name: "Collect", text: "Used solvent is kept separate, one type to a tank." },
    { name: "Distil", text: "Heating turns it to vapour and leaves the impurities behind." },
    { name: "Test", text: "It has to meet the same limits as new solvent." },
    { name: "Reuse", text: "It goes back to the process it came from." },
  ],
  note: sample("We recover toluene, methanol and ethyl acetate, about 80 percent of what we use."),
};

export const workingWell = {
  items: [
    { name: "Energy", text: "Heat from one process step can warm the next. Lagging, steam traps and motors lose the most when nobody checks them." },
    { name: "Safety", text: "Work with a hazardous material starts with a written risk assessment." },
  ],
  note: sample("No lost-time injury in the last 12 months. Every person has 24 hours of safety training a year."),
};

/** CSR. Name a project only when the company runs it. Delete the topics it has no project for. */
export const community = {
  title: "Our work in the community",
  text: "Corporate social responsibility (CSR) starts with the people who live beside our sites.",
  topics: [
    { name: "Skills", text: "Training for work in production, laboratories and maintenance. " + sample("Twenty apprentices a year.") },
    { name: "Health", text: "Better access to care in nearby towns and villages. " + sample("A free clinic day every month.") },
    { name: "Schooling", text: "Help for science teaching in local schools. " + sample("Six school laboratories equipped since 2020.") },
    { name: "Conduct", text: "The rules that employees, contractors and suppliers work by. " + sample("Signed by all of them, and renewed every year.") },
  ],
  note: sample("A committee of three directors decides on the yearly programme and publishes what was spent."),
};

export const measures = {
  title: "What we should be measured on",
  text: "Each figure is per tonne of product, so growth cannot hide waste.",
  items: ["Water used", "Energy used", "Solvent recovered", "Waste sent to landfill"],
  note: sample("Measured against 2024. Target for 2028: 15 percent less water and 10 percent less energy per tonne."),
};
