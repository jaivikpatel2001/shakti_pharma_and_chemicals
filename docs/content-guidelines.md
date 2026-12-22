# Content guidelines

## The rule that matters most

Never publish a claim the company has not confirmed. That covers certifications, regulatory approvals, capacity, product specifications, customers, export markets and dates.

Draft copy may describe what something is ("Samples from the batch are tested against its specification"). It may not state an achievement ("GMP certified", "exporting to 40 countries") without evidence on file. **The manufacturing and quality descriptions are still drafts and need the company's sign-off.**

## Placeholders

- Text waiting on the company goes in [square brackets].
- Unknown figures are `null` and show as XX.
- Realistic sample facts carry `sample: true` and the page says "Sample data". Never write samples for certificates, approvals, inspections, customers or awards.
- **"Stand-in photo"** marks a temporary Unsplash photo that does not show the company. The tag goes when `src` in `src/content/home.ts` points to your own picture, and all tags go when `site.draft` is false.
- **"Stand-in film"** marks the computer-drawn hero. It goes when `hero.standIn` is false.
- `npm run check:content` lists everything left.

## Voice

Plain, exact and calm. Write for a purchasing or quality manager comparing suppliers.

- Sentence case. Short sentences. British spelling.
- Say what a button does: "Request a quote", not "Get started". Keep the same label everywhere.
- Avoid "leading", "world-class", "cutting-edge", "seamless" and "solutions".
- No long dashes. Use a full stop, comma or colon.

## Needed from the company

| Item | Used in |
| --- | --- |
| Company story, founding year, leadership | Introduction |
| Years, facilities, categories, markets, capacity | Figures |
| Confirmation of the five product categories, then a list with CAS numbers and grades | Products |
| Equipment and process details | Manufacturing |
| Certificates and licences, with numbers and expiry dates | Quality |
| Which documents can be supplied | Document request |
| R&D team, equipment and projects | R&D |
| Environmental practice and community work | Sustainability |
| Countries supplied, by region | Where we supply |
| Email, phone, WhatsApp number, address, social links | Footer and all enquiry buttons |
| Photographs of the plant, laboratory, products and team | Whole page |
| Privacy policy and terms | Footer |

## Photographs

The stand-ins are Unsplash images under its free licence and do not show the company. Real photos should be landscape, at least 2400px wide, in natural light, with correct protective clothing. Save them in `public/images` and update `src/content/home.ts`.
