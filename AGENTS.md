## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Visual Story & Diagram Style Guide (Midnight Star Blueprint)

Always follow this aesthetic when creating or updating walkthroughs and SVG diagrams:

- **Layout & Grammar (`viewBox="0 0 800 450"`):**
  - Top-left kicker pill (`stroke-dasharray="3 2"`) + top-right muted mono metadata.
  - Strictly aligned flat grid of translucent navy cards (`CARD_BG = rgba(12, 29, 82, 0.72)`, `CARD_DARK = #061030`) with crisp `1px` dotted borders (`stroke-dasharray="3 3"`).
  - Minimal line-art icons inside dark circular badges (`<circle fill="#061030" />`), clean dashed arrows (`wt-flow`), and a full-width bottom summary bar.
- **Palette:** Ice blue `#93c5fd`, selection blue `#3b82f6`, emerald OK `#34d399`, coral error `#fb7185`, amber warning `#fbbf24`, ink `#f1f5f9`, muted `#94a3b8`.
- **Characters:** Use the shared 8-bit sprites (`JIMMY_GRID`, `KATIE_GRID`) from `BookingWalkthrough.astro` as the ONLY playful pixel elements on stage. Give each project its own original prop (do not copy the coffee mug across unrelated projects).
- **Avoid:** Tilted/rotated cartoon boxes, solid bright sticker fills (`#f8fafc`, `#fef3c7`, `#fee2e2`), thick neon outlines, or comic `×_×` faces on UI cards.
- **Copy & Tone:** Keep on-diagram text short, plain-English, and jargon-light so non-technical readers understand instantly (keep deeper code details inside `<details class="dev-drawer">`). Include bilingual EN + TH captions.
- **Anonymization:** Never expose real organization names, internal domains, server names, or secrets in public portfolio pages.
