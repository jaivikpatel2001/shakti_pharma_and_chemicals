# Client review on staging

Staging is the place where the client looks at the website before the public does.

**Address:** https://shaktipharma.vercel.app, and https://staging.shakti-pharma.com once its record is at GoDaddy, see [deployment.md](deployment.md)

It always shows the newest version of the `staging` branch.

## Who can open it

**Everyone who has the address, without an account.** Vercel's login page was switched off on 23 December 2026. Search engines are still told to stay out.

To close staging again: on Vercel, open **Settings**, **Deployment Protection**, switch **Vercel Authentication** on and save. A client can then get in only with a shareable link: open the staging deployment, choose **Share**, set access to "Anyone with the link". The free plan allows one such link for the whole account.

A password for staging needs the paid plan and an extra fee.

## What the client sees now

**Only the launch page.** Shakti Healthcare is delivered first, so all switches here are `false`. When it is Pharma's turn, set `home: true` in `src/config/page-visibility.ts` and push. The client then sees:

- The homepage, complete.
- A "coming soon" page behind every other link.
- Sample names, numbers, addresses and certificates, so the site can be judged as a whole. The footer says so. The email address and number reach nobody.
- "Stand-in photo" tags on temporary pictures.

## What to ask the client

1. Is the homepage right: the words, the pictures, the order?
2. Which products do you really supply, and which do you make yourself?
3. What are the real email, phone, WhatsApp number and address?
4. Which page should open next, and who sends its facts and photos?

Send [the client list](client-details.docx) with it. It asks for every detail that is still a sample.

Ask for one list of comments per round. It is quicker for both sides.

## After the review

- Change the text in `src/content`, push to `staging`, and tell the client. The address stays the same.
- Open a page when it is approved: [page-visibility-management.md](page-visibility-management.md).
- Publish when everything is approved: [release-workflow.md](release-workflow.md).

## Show one page to the client before it is public

Make a branch such as `preview/quality`, set that page to `true` there, and push it. Vercel gives it its own address, open to everyone who has it, and staging stays as it is.

Vercel builds only `staging` at the moment. For this, first change the rule in [deployment.md](deployment.md#settings-on-vercel).
