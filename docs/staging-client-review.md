# Client review on staging

Staging is the place where the client looks at the website before the public does.

**Address:** https://shakti-pharma-git-staging-jaivik01092001s-projects.vercel.app

It always shows the newest version of the `staging` branch.

## Who can open it

Vercel asks for a login. Only the owner of the Vercel account gets in directly. There are two ways to let a client in:

| Way | How | Good to know |
| --- | --- | --- |
| **Shareable link** (recommended) | On Vercel, open the staging deployment, choose **Share**, set access to "Anyone with the link", copy the link | The client needs no account. The free plan allows one such link for the whole account. You can withdraw it at any time |
| Switch the login off | **Settings**, **Deployment Protection**, **Vercel Authentication** | Anyone who guesses the address can open it. Search engines are still told to stay out |

A password for staging needs the paid plan and an extra fee.

## What the client sees now

- The homepage, complete.
- A "coming soon" page behind every other link.
- "Sample data" and "Stand-in" notes, because company facts are still missing.
- Email and phone are samples. The email address and number reach nobody.

## What to ask the client

1. Is the homepage right: the words, the pictures, the order?
2. Which products do you really supply, and which do you make yourself?
3. What are the real email, phone, WhatsApp number and address?
4. Which page should open next, and who sends its facts and photos?

Ask for one list of comments per round. It is quicker for both sides.

## After the review

- Change the text in `src/content`, push to `staging`, and tell the client. The address stays the same.
- Open a page when it is approved: [page-visibility-management.md](page-visibility-management.md).
- Publish when everything is approved: [release-workflow.md](release-workflow.md).

## Show one page to the client before it is public

Make a branch such as `preview/quality`, set that page to `true` there, and push it. Vercel gives it its own protected address, and staging stays as it is.

Vercel builds only `staging` at the moment. For this, first change the rule in [deployment.md](deployment.md#settings-on-vercel).
