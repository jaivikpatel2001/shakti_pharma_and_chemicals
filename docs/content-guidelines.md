# Content guidelines

## What the company is

Shakti Pharma & Chemicals **trades, sources, supplies and manufactures** pharmaceutical raw materials and chemicals. Never describe it only as a manufacturer, and never as only a trader. Where a sentence is true for one side only, say which: "materials we make ourselves", "materials we source".

Shakti Healthcare is a separate company with its own website and repository. It only manufactures. Do not copy text, pictures or components between the two, and do not mention one on the other's website unless the company asks for it.

## The rule that matters most

Never publish a claim the company has not confirmed. That covers certifications, regulatory approvals, capacity, product specifications, customers, export markets and dates.

Draft copy may describe what something is ("Samples from the batch are tested against its specification"). It may not state an achievement ("GMP certified", "exporting to 40 countries") without evidence on file. **The manufacturing and quality descriptions are still drafts and need the company's sign-off.**

## Samples

- Names, numbers, addresses, certificates and the product list were **made up on 23 December 2026**, at the client's request, so the site can be judged as a whole. The footer says so on every page, and search engines are kept out while `site.draft` is true.
- A made-up value stands in `sample("…")`. Write the real one and take `sample()` away. `sample: true` marks a whole block, such as the vision or a product category. Never add an unmarked guess.
- Sample certificates start with SAMPLE, the sample email ends in `.example`, and the sample telephone number holds three zeros in a row at the start, so nobody can take them for real or be disturbed by them.
- **"Stand-in photo"** marks a temporary Unsplash photo that does not show the company. The tag goes when the content file points to your own picture, and all tags go when `site.draft` is false.
- **Generated pictures** have no tag. Those of a plant, a warehouse, a building or water use `draftOnly` in the content files, because visitors would take them for the real place. `check:content` lists them until a real photo replaces them. Generated pictures of materials may stay.
- `npm run check:content` lists everything left.

## Voice

Plain, exact and calm. Write for a purchasing or quality manager comparing suppliers.

- Sentence case. Short sentences. British spelling.
- Say what a button does: "Request a quote", not "Get started". Keep the same label everywhere.
- Avoid "leading", "world-class", "cutting-edge", "seamless" and "solutions".
- No long dashes. Use a full stop, comma or colon.

## Needed from the company

Send them [the client list](client-details.md), also as a [Word file](Shakti-Pharma-client-details.docx) they can type into. It has 68 details and 19 photographs to fill in, each detail with the sample that stands on the site now.

## Photographs

The stand-ins are Unsplash images under its free licence and do not show the company. Real photos should be landscape, at least 2400px wide, in natural light, with correct protective clothing. Save them in `public/images` and update the content file of the page.
