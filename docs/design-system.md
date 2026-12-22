# Design system

Source of truth: `src/app/globals.css`.

## Idea

The logo exists in three colourways: white, navy and teal. Those are the page's three tones. The quarter-round cut on the logo's letters is the only decorative shape. The logo's ribbon draws itself in the manufacturing chapter, and the hero's molecules gather into the logo at the end of the film. Version 2 adds one idea: scale. Powder looks like mountains, then crystals, then molecules.

## Colour

Contrast is measured against the background each colour sits on. AA needs 4.5 for text and 3 for controls.

| Token | Light | Dark | Role |
| --- | --- | --- | --- |
| `paper` | #FFFFFF | #071726 | Page background |
| `mist` | #F3F6F7 | #0C2235 | Alternate background |
| `ink` | #0C2843 (15.0) | #E9EFF3 (15.6) | Text |
| `muted` | #4A5D70 (6.8) | #9DB0C1 (8.1) | Secondary text |
| `rule` | #D5DCE2 | #213A50 | Dividers |
| `control` | #7A889B (3.6) | #5B7086 (3.5) | Input and button borders |
| `action` | #00776C (5.5) | #3CC9B9 (8.8) | Buttons, links, selected state |
| `deep` | #0C2843 | #0F3050 | Navy sections |
| `field` | #00A494 | #0A4F4B | Teal section |
| `foot` | #071726 | #040E18 | Footer |
| `brand-teal` | #00A494 | #00A494 | Logo teal, for graphics |

**Never use logo teal (#00A494) for text on white.** It measures 3.1. Use `action`.

## Type

Archivo, a variable font with weight and width axes, for everything. Headlines are slightly expanded with tight tracking.

| Class | Size | Use |
| --- | --- | --- |
| `display` | 32 to 108px | Hero, sustainability, final call to action |
| `title` | 34 to 68px | Section headings |
| `statement` | 26 to 52px | Introduction |
| `subhead` | 20 to 24px | Item headings |
| `lead` | 18 to 23px | Opening paragraphs |
| body | 17px | Everything else |

## Layout

- `wrap`: centred column, 1440px at most, with a 20 to 64px gutter.
- `section`: 72 to 160px of vertical space.
- 12 columns from 1024px. One column on phones.
- Breakpoints: 640, 768, 1024, 1280, 1536. The full menu appears from 1280.

## Shape

- `cut`: one large bottom-right curve, for photographs, the map, the request form and the lead call to action.
- 4px corners on buttons and inputs. No pills, shadows, gradients or glass effects.

## Avoid

All-caps labels above headings, section numbers, scroll hints, decorative dots, rows of identical cards, and long dashes in visible text.
