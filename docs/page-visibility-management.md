# Opening and closing pages

One file decides which pages visitors can open: [src/config/page-visibility.ts](../src/config/page-visibility.ts).

```ts
home: true,      // open
careers: false,  // shows "coming soon"
```

**Today every page is closed, the homepage too.** Shakti Healthcare goes to the client first. Pharma follows.

`home` is special: while it is `false` the whole website is closed, and every address shows the [launch page](launch.md). Set it to `true` first, then open the other pages one by one.

## What visitors see

| | Your computer | Staging | Live website |
| --- | --- | --- | --- |
| `true` | The page | The page | The page |
| `false` | **The page** | Coming soon | Coming soon |
| `home: false` | **The page** | The launch page, for every address | The launch page, for every address |
| An address that does not exist | 404 | 404 | 404 |

## Open or close a page

1. Open `src/config/page-visibility.ts`.
2. Change `false` to `true`, or the other way round. Save.
3. Push to `staging`. The staging website updates by itself in a few minutes.

Nothing else needs to change.

## Pages inside other pages

A page needs every page above it to be open.

| This stays closed | until this is open too |
| --- | --- |
| `infrastructure` (the facilities page) | `manufacturing` |
| Each entry in `productCategories` | `products` |
| Every product | its category, and `products` |
| Every article | `insights` |

Example: to show the APIs, set both `products: true` and `apis: true`.

## What a closed page does

- Its address shows "The careers page is coming soon." with a way back to the homepage.
- Menus keep the link. The desktop panel says "Coming soon" before the click.
- Search engines are told to leave it out, and the sitemap does not list it.
- Its text is not in the published page, nor in the data Next.js loads on a click.
- While `products` is closed, the product search disappears from the menu and the 404 page.

Once it is open, the homepage introduces every topic, also those whose pages are still closed.

**This is not a lock.** It decides what visitors see. Script files for a closed page still exist on the server without a link to them, and anyone who can open the GitHub repository can read everything. Never use a switch to keep something secret.

## Add a new page

1. Create the page in `src/app/(site)`.
2. Add its name to `page-visibility.ts`.
3. Add its address to `ADDRESSES` in [src/lib/pages.ts](../src/lib/pages.ts). TypeScript stops the build until steps 2 and 3 match.
4. Add its address to [src/lib/paths.ts](../src/lib/paths.ts), so the sitemap can list it.
5. Start the page with this line:

```tsx
if (!isPageEnabled("/new-page")) return <ComingSoon name="new" />;
```

A new product category needs only its entry in the catalogue and its switch. TypeScript asks for the switch.

## Change the "coming soon" page

Text and picture: [src/content/coming-soon.ts](../src/content/coming-soon.ts). Layout: [src/sections/ComingSoon.tsx](../src/sections/ComingSoon.tsx).

Once `site.draft` is `false`, the page also offers an "Email us" button. Until then the email address is a sample.

## Checks

| Command | Proves |
| --- | --- |
| `npm test` | Every page has a switch, parents close their children, menus and search details follow |
| `npm run check:seo -- https://the-address` | On a running site: closed pages show only "coming soon", unknown addresses answer 404 |

## Why links stay in the menus

The first plan hid closed pages completely. On 22 December 2026 the decision changed: closed pages show "coming soon" instead, so visitors see what the website will hold.
