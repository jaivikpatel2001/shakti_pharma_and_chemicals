# Shakti Pharma & Chemicals website

Corporate website for a pharmaceutical raw-material manufacturer. Phase 1 is the homepage; other pages start after the client approves it.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Copy `.env.example` to `.env.local` to set the public address.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build, with type checking |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run check:content` | Lists every fact, photo and page still missing. Fails until the list is empty |
| `npm run check:scale` | Checks the arithmetic behind the ruler in the hero |

## Where to change things

| To change | Edit |
| --- | --- |
| Homepage text, figures, photos | `src/content/home.ts` |
| Email, phone, WhatsApp, address, social links | `src/config/site.ts` |
| Menus and links to future pages | `src/config/navigation.ts` |
| Colours, type sizes, spacing | `src/app/globals.css` |

## Documentation

- [Homepage image prompts](docs/homepage-image-prompts.md). **Start here to make the images**
- [Asset generation guide](docs/asset-generation-guide.md), everything including the hero clips
- [Version 2 proposal](docs/creative-proposal.md), approved
- [Looping animations](docs/animations.md), the preloader and the ripple
- [Hero film: from pictures to frames](asset-source/render/README.md)
- [Architecture](docs/architecture.md)
- [Design system](docs/design-system.md)
- [Component guidelines](docs/component-guidelines.md)
- [Animation guidelines](docs/animation-guidelines.md)
- [Content guidelines](docs/content-guidelines.md)
- [Development plan](docs/development-plan.md)
- [Deployment](docs/deployment.md)
- [Work log](docs/done.md)
