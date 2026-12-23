# Deployment

| | Staging | Live website |
| --- | --- | --- |
| Address | https://staging.shakti-pharma.com | https://shakti-pharma.com |
| Branch | `staging` | `main` |
| Vercel environment | Preview | Production |
| Shows | The pages that are `true` | The launch page until the opening, then the pages that are `true` |
| Search engines | Blocked | Blocked until the opening |

Host: Vercel, project `shakti-pharma`. Code: GitHub, `jaivikpatel2001/shakti_pharma_and_chemicals`. Each Shakti website has its own project, settings and domain; neither can change the other.

**State on 23 December 2026:** Both branches are deployed. `main` shows only the launch page, without a countdown until a date is set. Staging shows the launch page too, because every page is closed. The old address https://shaktipharma.vercel.app keeps working, and `NEXT_PUBLIC_SITE_URL` for Preview still names it: change it to the staging address on Vercel, which asks for a code by email.

## How it updates

Every push to `staging` updates the staging address after two or three minutes. Every merge into `main` updates the live website. If a build fails, the old version stays.

## Settings on Vercel

**Settings**, **Environment Variables**. Tick only the environment named here.

| Name | Preview | Production |
| --- | --- | --- |
| `NEXT_PUBLIC_APP_ENV` | `staging` | `production` |
| `NEXT_PUBLIC_SITE_URL` | `https://staging.shakti-pharma.com` | `https://shakti-pharma.com` |
| `NEXT_PUBLIC_LAUNCH_AT` | Empty | The opening, see [launch.md](launch.md) |

What each one means: [environment-configuration.md](environment-configuration.md). A build whose setting and Vercel environment disagree stops by itself.

Vercel builds only `staging` and `main`, and no other branch. The rule is under **Settings**, **Build and Deployment**, **Ignored Build Step**: `[ "$VERCEL_GIT_COMMIT_REF" != "staging" ] && [ "$VERCEL_GIT_COMMIT_REF" != "main" ]`.

## Domains

On Vercel under **Settings**, **Domains**:

| Domain | Goes to |
| --- | --- |
| `staging.shakti-pharma.com` | Branch `staging` |
| `shakti-pharma.com` | Production |
| `www.shakti-pharma.com` | Redirects to `shakti-pharma.com` |

Vercel named these records on 23 December 2026. They go in at GoDaddy, under **DNS** of the domain. They belong to this project only: never copy them to another website. HTTPS follows by itself once a record is right.

| Type | Name | Value |
| --- | --- | --- |
| `CNAME` | `staging` | `4da7a5e9d1442318.vercel-dns-017.com` |
| `A` | `@` | `216.198.79.1`, and no other `A` record |
| `CNAME` | `www` | `4da7a5e9d1442318.vercel-dns-017.com` |

**The email of the company runs on this domain** (Microsoft 365). Never change or delete its `MX` and `TXT` records, or email stops. Only the `A` and `CNAME` records of the website change. Today the address shows a small GoDaddy page, which the new records replace.

## Update the live website

1. Check the change on staging.
2. Merge `staging` into `main` and push it. Until the opening, visitors still see only the launch page.
3. Run `npm run check:seo -- https://shakti-pharma.com`. Before the opening it must say that the website is closed.

The website opens at the moment set in [launch.md](launch.md), and not before the launch checklist below is done.

The free plan of Vercel is for personal, non-commercial use. A company website needs the Pro plan before launch.

## Launch checklist

- [ ] The date and time are set, see [launch.md](launch.md)
- [ ] The client has approved all copy
- [ ] Every sample is replaced and `npm run check:content` passes
- [ ] `site.draft` is `false` in `src/config/site.ts`
- [ ] The right pages are open in `src/config/page-visibility.ts`, including the privacy policy and terms
- [ ] `npm test`, `npm run lint` and `npm run build` pass
- [ ] The Unsplash entry is removed from `next.config.ts`
- [ ] The opening is rehearsed on staging with `/launch?seconds=10`, on a real Android phone and iPhone too
- [ ] The site installs on a real phone, and a visited page opens in airplane mode
- [ ] Email, phone and WhatsApp links are tested on a real phone
- [ ] A lawyer has checked the privacy policy, the terms, and the analytics notice if analytics is on
- [ ] After the opening: `npm run check:seo -- https://shakti-pharma.com` passes, Lighthouse is run, and the sitemap is submitted in Google Search Console

## Another host

Any host with Node 20.9 or newer works: `npm ci`, `npm run build`, `npm start`, with the settings above.
