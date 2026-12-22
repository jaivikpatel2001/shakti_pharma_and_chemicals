# Work log

Newest first. Times are India Standard Time. Add an entry after every significant milestone.

## 2026-12-22 18:59: Version 2 approved, and everything that needs no new pictures built

**Completed**
- New scroll hero, "The White Range", with a computer-drawn stand-in film and live 3D molecules that gather into the logo.
- Molecule explorer built from published paracetamol crystal data, and a one-peak chart in Quality.
- Realistic sample facts, each marked on the page.
- Preloader on every page load, and a ripple in Sustainability. Details in `animations.md`.
- Asset guide rewritten with exact steps for Gemini and Flow, and six layout pictures to attach.

**Your generation tools, tested**

| | Local image | Colab video |
| --- | --- | --- |
| Result | Not usable. Looks like fur or bark | Not usable. The camera hardly moves, a tool appears, the heap changes shape |
| File | `asset-source/images/tests/hero-range-local-seed1201.png` | `asset-source/videos/tests/hero-pullback-colab-seed1955006156.mp4` |
| Model | Stable Diffusion 1.5 | Wan 2.2 |
| Seed | 1201 | 1955006156 |
| Settings | 768 x 432 with `--hd`, 475 seconds | 832 x 480, 5 seconds, Text only, Pull back, Fast, 179 seconds |

Image prompt:

```text
macro photo of fine white powder shaped like a snowy mountain range, sharp ridgelines, one dominant peak on the right, plain dark navy blue background, empty dark sky, hard side light from the left, long soft shadows, 100mm macro lens, studio photograph, highly detailed
```

Image negative prompt:

```text
clouds, stars, trees, people, buildings, text, watermark, logo, moon, blurry, illustration, painting, oversaturated
```

Video prompt:

```text
Extreme macro shot of fine white powder that looks like a vast snow-covered mountain range with sharp ridgelines, against a plain deep navy blue background. In one continuous shot the camera pulls straight back at a slow constant speed until the mountains are revealed as a small heap of white powder in a shallow round brushed stainless steel dish on a dark steel laboratory bench. The powder and the dish stay perfectly still. Low side light from the left, steady light, photorealistic, sharp focus.
```

**Tested on the production build, on this computer**
- Lighthouse performance: phone 98 in two clean runs (92 while other work ran on the computer), desktop 100. Accessibility and best practices 100. SEO 69, only because the draft blocks search engines on purpose.
- First load: phone 661 KB, desktop 677 KB.
- Widths 320, 375, 1024, 1440 and 1920px, light, dark and reduced motion, a sideways phone, a tablet, no 3D support and no JavaScript.

**Fixed during testing**
- On a sideways phone the headline ran over the mountains without its dark fade.
- "Stand-in photo" would also have appeared on your own pictures. It now marks only Unsplash photos.

**Decisions**
- Lottie downloads need a LottieFiles account, so two simple stand-ins are used until the chosen files arrive.
- The hero uses 746,496 triangles, above the first limit of 500,000. It draws in 2.5 to 5 milliseconds per frame here.

**Not tested**
- Real phones, Safari, Firefox and screen readers.

## 2026-12-22 17:51: Version 2 proposal and asset guide

The client brief changed to a cinematic, scroll-driven homepage. This entry covers planning only. No website code changed.

**Completed**
- Reviewed the references again for motion and 3D. Pinterest was partly hidden behind a login.
- Measured 3D library sizes and realistic frame sizes on this computer.
- Checked which video tools accept both a first and a last frame.
- Wrote `creative-proposal.md`, covering all 20 requested items.
- Wrote `asset-generation-guide.md`: 63 images, 4 videos, 5 sets of real photographs, and a checklist.

**Proposed, waiting for approval**
- Hero: a snow-white mountain range that turns out to be powder, then a crystal, then its molecules.
- Image frames for the filmed scenes and live 3D for the molecules.
- Three.js without React Three Fiber, because there is only one 3D scene.
- Real company name, with all other unconfirmed content marked as sample.

## 2026-12-22 17:15: Homepage tested and documented

**Completed**
- Tested the production build in Chrome at 320, 375, 1024, 1440 and 1920px, covering light, dark and reduced motion. No sideways scrolling, script errors, broken images or automated accessibility findings.
- Lighthouse, on this computer: desktop 100 for performance. Mobile 97 to 98 in four of the last five runs, with one run at 79. Accessibility and best practices 100. SEO 69, only because the draft blocks search engines on purpose.
- Tested menus by mouse and keyboard, the phone menu, saved theme, scroll to top, deep links to product rows, the empty document request, and the counter with a temporary number.
- Wrote the README, `.env.example` and the documents in this folder.

**Fixed during testing**
- The hero photo's curve animated from the wrong corner, and the photo did not line up with the text above 1440px.
- Tab skipped past an open menu instead of entering it.
- Links to a product row overshot on phones because the row above closed during the scroll. Rows now open independently.
- Four stand-in photos timed out on a cold start. Their source files are now smaller.
- "(page follows)" text was slightly too light, and the WhatsApp button sat outside the page landmarks.

**Not tested**
- Real phones, Safari and Firefox.
- Screen readers. Only automated accessibility checks were run.
- Sending an email or WhatsApp message, because no address or number has been supplied.

## 2026-12-22 16:56: Homepage sections built

**Completed**
- Eleven sections, with all copy in `src/content/home.ts`.
- Five-category product list, four-stage manufacturing chapter, document request form and region map.

**Decisions**
- Products come before company figures, because buyers look for the product first.
- The final call to action leads with one route instead of three equal cards.
- Quote and document requests open an email. A contact form needs a server route and belongs to the Contact page.
- The map marks no countries until the company confirms them.

## 2026-12-22 16:54: Design foundation

**Completed**
- Colour, type and spacing tokens for light and dark, measured for contrast.
- Header with menu panels, phone menu, footer, theme switch, WhatsApp and scroll-to-top buttons.
- Logo converted from the client's vector PDF without redrawing.
- World outline generated from Natural Earth public-domain data.

**Decisions**
- Logo teal is for graphics only. It is too light for text on white, so buttons and links use a darker teal.
- Stand-in photographs load from Unsplash and are labelled on the page.

## 2026-12-22 16:49: Libraries installed

- GSAP, @gsap/react, Lenis, Motion and Lucide React.

## 2026-12-22 16:43: Project created

- Next.js 16.5 with TypeScript, Tailwind CSS and ESLint, using the official `create-next-app` command.

---

## Pending

- [ ] Style test: two versions of HOME-HERO-01, then the rest of the wave 1 assets
- [ ] Download the two LottieFiles animations, see `animations.md`
- [ ] Version 2 of the products, manufacturing, figures, R&D and insights sections, once the images arrive
- [ ] Client review of the homepage. No other page starts before approval
- [ ] Company facts, contact details and photographs: run `npm run check:content` for the list
- [ ] Sign-off on the draft manufacturing and quality descriptions
- [ ] Social share image, once photography exists
- [ ] Checks on real phones, Safari, Firefox and a screen reader
- [ ] Hosting account and domain
