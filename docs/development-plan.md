# Development plan

> **Version 2 was approved on 22 December 2026.** Everything that needs no new pictures is built. The rest waits for the images in [asset-generation-guide.md](asset-generation-guide.md). The direction is in [creative-proposal.md](creative-proposal.md).

## Phase 1: homepage

Header, footer, WhatsApp and scroll-to-top buttons, light and dark themes, a preloader, and these sections in order: scroll film hero, introduction, products, molecule explorer, manufacturing, figures, quality with document request, R&D, sustainability, where we supply, insights, final call to action.

| Part | State |
| --- | --- |
| Hero, molecule explorer, one-peak chart, preloader, sample facts | Built. The hero uses a computer-drawn stand-in film |
| Products, manufacturing, figures, R&D, insights in their version 2 form | Waiting for the wave 1 images |

**Gate: no other page is started until the client approves the homepage.**

## Phase 2: company content

Replace every item reported by `npm run check:content` for text, figures, contact details and photographs.

## Phase 3: remaining pages

| Page | Purpose |
| --- | --- |
| About | Story, leadership, values |
| Products | Searchable list by name, CAS number and category, with a page per product |
| Manufacturing | Facilities, equipment, process |
| Quality | Quality system, certificates, document requests |
| R&D | Capabilities and custom development |
| Sustainability and CSR | Practice and initiatives |
| Insights | Articles |
| Careers | Openings |
| Contact | Enquiry form with a server route, spam protection and email delivery |
| Privacy policy, Terms | Legal text supplied by the company |

For each page: add the route, add its copy in `src/content`, set its path in `pages` and update the header links in `src/config/navigation.ts`, then add it to `src/app/sitemap.ts`.

## Phase 4: launch

Follow the checklist in [deployment.md](deployment.md).

## Open decisions

- Who will edit content after launch, and whether that needs a CMS.
- Where enquiries should be delivered.
- Whether the site needs other languages.
