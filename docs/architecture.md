# Architecture

## Stack

| Tool | Version | Used for |
| --- | --- | --- |
| Next.js (App Router, Turbopack) | 16.5 | Framework. `cacheComponents` and `partialPrefetching` are on |
| React | 19.3 | UI |
| TypeScript | 5.9 | Types |
| Tailwind CSS | 4.3 | Styling, through tokens in `globals.css` |
| GSAP + ScrollTrigger | 3.15 | Scroll-linked effects only |
| Three.js | 0.188 | The molecule scenes. Loaded only when needed, never on phones |
| lottie-web (light build) | 5.13 | Preloader and the Sustainability ripple |
| Motion (formerly Framer Motion) | 15.0 | Header menu panels |
| Lenis | 1.3 | Smooth scrolling |
| Lucide React | 1.95 | Icons |

This Next.js version differs from older ones. Read the matching guide in `node_modules/next/dist/docs/` before using an API. Two examples: `priority` on images is now `preload`, and `new Date()` in a Server Component needs special handling, which is why the copyright line has no year.

## Folders

```
src/
  app/            Routes, layout, global CSS, icon, robots, sitemap, 404
  components/
    common/       Header, Footer, Logo, ThemeToggle, WhatsAppButton, ScrollToTop
    ui/           Photo, PageLink, SampleNote
    animations/   SmoothScroll, CountUp, Preloader, Loop
    media/        Frame player and the hero's ruler
    three/        The molecule scenes
  sections/home/  One file per homepage section
  content/        Page copy and photos, one file per page
  config/         Company details and navigation
  lib/            GSAP setup, useScrolledPast
scripts/          check-content (launch gate), check-scale (ruler), build-molecule (crystal data)
public/images/    world.svg (Natural Earth outline, public domain), hero frames and stills
public/data/      Paracetamol crystal data (Crystallography Open Database 2007205, CC0)
public/animations/  Lottie files
asset-source/     Not published: film renderer, layout pictures, test results
```

## Decisions

- **Server Components by default.** Only sections that react to the visitor use `"use client"`: Hero, Products, Manufacturing, GlobalPresence, DocumentRequest and the header parts. Every route is static HTML.
- **Content is separate from layout.** Sections read from `src/content`. A CMS can replace those files later without touching components.
- **Theme without React state.** The theme is `data-theme` on `<html>`. A short script in `<head>` applies a saved choice before the first paint, so there is no flash. Light is the default.
- **One hero, three levels.** The script in `<head>` sets `data-film` when motion is allowed and data saver is off. Those visitors get the scroll film. Everyone else gets still pictures and no film is downloaded. Desktops with 3D support draw the molecules live; phones and others get pre-drawn frames.
- **Frames load in two steps.** Every twelfth frame loads after the page, the rest when the visitor starts to scroll. This keeps the first load on phones under 700 KB.
- **Three.js without React Three Fiber.** There are only two small scenes.
- **No form backend in Phase 1.** Quote and document requests open a prefilled email. Nothing is stored or sent by the site.
- **Draft mode.** `site.draft` in `src/config/site.ts` tags Unsplash photos and the stand-in film, labels sample facts and unbuilt pages, and blocks search engines. Set it to `false` at launch.
- **Unbuilt pages have no dead links.** `PageLink` renders plain text until its route is set in `navigation.ts`.
- **Product rows open independently.** Closing the previous row automatically moved the row a visitor had just tapped, so it was removed.

## Known limits

- The hero film is a computer-drawn stand-in until the real clips arrive.
- Stand-in photos load from Unsplash through the Next.js image resizer, which gives up after 7 seconds. Local photos remove this risk.
- There is no social share image yet. It needs approved photography.
