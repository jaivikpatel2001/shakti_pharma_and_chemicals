# Deployment

| | Staging | Live website |
| --- | --- | --- |
| Address | https://staging.shakti-pharma.com | https://shakti-pharma.com |
| Branch | `staging` | `main` |
| Vercel environment | Preview | Production |
| Shows | The pages that are `true` | The launch page until the opening, then the pages that are `true` |
| Search engines | Blocked | Blocked until the opening |

Host: Vercel, project `shakti-pharma`. Code: GitHub, `jaivikpatel2001/shakti_pharma_and_chemicals`. Each Shakti website has its own project, settings and domain; neither can change the other.

**State on 23 December 2026:** only `staging` is deployed, and it shows the launch page, because every page is closed. Nothing has been published from `main`. The old address `shaktipharma.vercel.app` keeps working.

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

**Only `staging` is built for now.** The rule is under **Settings**, **Build and Deployment**, **Ignored Build Step**: `[ "$VERCEL_GIT_COMMIT_REF" != "staging" ]`. To publish the live website, change it to `[ "$VERCEL_GIT_COMMIT_REF" != "staging" ] && [ "$VERCEL_GIT_COMMIT_REF" != "main" ]`.

## Domains

On Vercel under **Settings**, **Domains**:

| Domain | Goes to |
| --- | --- |
| `staging.shakti-pharma.com` | Branch `staging` |
| `shakti-pharma.com` | Production |
| `www.shakti-pharma.com` | Redirects to `shakti-pharma.com` |

Vercel then names the exact records. Add them at GoDaddy, under **DNS** of the domain. Copy what Vercel shows and not the values from another website: they can differ for each project. HTTPS follows by itself once the records are right.

**The email of the company runs on this domain** (Microsoft 365). Never change or delete its `MX` and `TXT` records, or email stops. Only the `A` and `CNAME` records of the website change. Today the address shows a small GoDaddy page, which the new records replace.

## Publish the live website

1. Do the launch checklist below, as far as it is ready. The launch page may already be online without it: it shows no samples.
2. Add the Production settings from the table above.
3. Change the **Ignored Build Step**, so that `main` is built.
4. Connect `shakti-pharma.com` and `www.shakti-pharma.com`, and change their records at GoDaddy.
5. Merge `staging` into `main`.
6. Run `npm run check:seo -- https://shakti-pharma.com`. It must say that the website is closed.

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
