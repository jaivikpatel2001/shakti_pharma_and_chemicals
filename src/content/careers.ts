import { sample } from "@/lib/sample";
import { made, standIn } from "./photo";

export const careers = {
  title: "Work that has to be right.",
  lead: "We make, source, test and move the materials that other companies build medicines from.",
  image: standIn("1669101283985-ab2b293923df", "Two colleagues in protective clothing reading from a tablet together"),
  detail: made("manufacturing/home-manufacturing-testing", "Gloved hand placing a glass vial in a round sample tray"),
};

export const teams = {
  title: "Where you could work",
  items: [
    { name: "Production", text: "Run the vessels, dryers and mills. You follow a written process and record what really happened." },
    { name: "Quality", text: "Sample, test and review. You need patience, and the nerve to say no to a batch." },
    { name: "Research", text: "Find a route, build a method and carry both to the plant." },
    { name: "Engineering", text: "Keep water, steam, air and machines steady, day and night." },
    { name: "Sourcing and supply", text: "Check makers, buy, plan and ship, so that customers receive what they ordered on the day they expect it." },
  ],
};

/** Made-up vacancies. Replace them with real ones, or leave the list empty and the page says so. */
export const openings: { title: string; place: string; text: string }[] = sample([
  { title: "Sourcing executive", place: "Vadodara, office", text: "Finds and assesses makers of excipients and intermediates, and keeps their files complete." },
  { title: "Quality assurance officer", place: "Vadodara, plant", text: "Reviews batch records and suppliers' certificates before anything is released." },
  { title: "Export documentation assistant", place: "Vadodara, office", text: "Prepares invoices, certificates and dangerous goods papers for each shipment." },
]);

export const hiring = {
  title: "Current openings",
  empty: "No openings are listed at the moment. If your experience fits one of these teams, send us your CV and say which one.",
  note: sample("Every job comes with health insurance, a month of paid training and a mentor for the first year."),
};
