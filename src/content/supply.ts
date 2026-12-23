import { sample } from "@/lib/sample";
import { standIn } from "./photo";

export const supply = {
  title: "Made is not delivered.",
  lead: "Bulk orders need storage, packing, papers and transport that suit the material. We plan them with you, in India and abroad.",
  image: standIn("1551403793-9beb68d417af", "Cargo ship crossing a dark blue sea, seen from above", 2400),
};

export const order = {
  title: "An order, from both sides",
  sides: ["You", "We"],
  stages: [
    { name: "Enquiry", you: "Send the material, grade, quantity and destination.", we: "Check whether we make it or source it, and what is in stock." },
    { name: "Offer", you: "Compare the specification with your own.", we: "Quote price, pack size, lead time and documents." },
    { name: "Approval", you: "Test a sample in your process.", we: "Send the sample with the papers for your supplier file." },
    { name: "Order", you: "Confirm quantity, delivery date and marks.", we: "Reserve or produce the batch, and tell you if a date moves." },
    { name: "Release", you: "Nothing yet.", we: "Check identity, results, labels and seals before anything leaves." },
    { name: "Delivery", you: "Inspect the drums and sign for them.", we: "Send the tracking details and the original papers." },
    { name: "Afterwards", you: "Tell us about anything unusual.", we: "Answer complaints, and follow the batch back if we need to." },
  ],
  note: sample("Usual lead time: one week from stock, two to six weeks for the rest. Smallest order 1 kg. Payment 30 days after delivery for approved accounts."),
};

export const storage = {
  title: "Stored the way the label says",
  text: "A good batch can still be spoiled by a warm warehouse or an open lid.",
  items: [
    { name: "Dry", text: "Powders that take up water stay sealed in lined drums." },
    { name: "Cool", text: "Materials with a temperature limit are kept and moved inside it, with a record." },
    { name: "Apart", text: "Flammable solvents, strong acids and oxidisers each have their own place." },
    { name: "On hold", text: "Stock that is not released is marked and kept away from stock that is." },
  ],
  images: [
    standIn("1660174802978-16c7e2fa7e89", "Rows of grey steel drums"),
    standIn("1710141530542-f792450e736e", "White sacks stacked in a warehouse"),
  ],
  note: sample("One warehouse in Vadodara, 4,000 m². Rooms at 15 to 25 °C and at 2 to 8 °C, both recorded day and night."),
};

/** The usual papers for goods of this kind. What an order needs depends on the material and the country. */
export const papers = {
  title: "What travels with the goods",
  routes: [
    { name: "Within India", items: ["Tax invoice", "E-way bill", "Certificate of analysis", "Safety data sheet"] },
    { name: "Export", items: ["Commercial invoice and packing list", "Bill of lading or air waybill", "Certificate of origin", "Certificate of analysis", "Safety data sheet", "Dangerous goods declaration, where it applies"] },
  ],
  text: "Some countries ask for an import licence or a written confirmation for active ingredients. Tell us the destination early, so the papers do not hold up the goods.",
  note: sample("We ship to 22 countries, by sea from Mundra and Nhava Sheva and by air from Ahmedabad. Usual terms: FOB, CIF and DAP."),
};
