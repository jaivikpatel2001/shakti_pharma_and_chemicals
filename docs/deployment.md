# Deployment

Nothing is deployed yet.

## Recommended host

Vercel, which runs Next.js without extra setup. Its free plan is for non-commercial use, so a company site needs a paid plan. Any host that runs Node 20.9 or newer also works with `npm run build` and `npm start`.

## Steps on Vercel

1. Push the repository to GitHub, GitLab or Bitbucket.
2. Import it in Vercel. The framework settings are detected.
3. Set `NEXT_PUBLIC_SITE_URL` to the final address, such as `https://www.example.com`.
4. Optional: set `NEXT_PUBLIC_GA_ID` and `GOOGLE_SITE_VERIFICATION`. See `.env.example`.
5. Deploy, then connect the domain.

Changing any of these needs a new build.

## Sharing a draft with the client

Keep `site.draft` set to `true`. Search engines are then blocked by both `robots.txt` and a page tag. This is not a password: anyone with the link can open it.

## Launch checklist

- [ ] The client has approved all copy, especially manufacturing and quality
- [ ] `site.draft` is `false` in `src/config/site.ts`
- [ ] `npm run check:content` passes
- [ ] `npm run lint` and `npm run build` pass
- [ ] `npm run check:seo -- https://the-live-address` passes
- [ ] The site installs on a real Android phone and iPhone, and a visited page opens in airplane mode
- [ ] A lawyer has checked the analytics notice, if analytics is on
- [ ] The Unsplash entry is removed from `next.config.ts`
- [ ] Email, phone and WhatsApp links are tested on a real phone
- [ ] Privacy policy and terms are published
- [ ] Lighthouse is re-run on the live address
- [ ] The sitemap is submitted in Google Search Console
