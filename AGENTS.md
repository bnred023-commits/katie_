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
  - Keep walkthrough prose straightforward and technical (avoid heavy door/pass/card metaphors).
  - Use `encode` / `decode` (not `เข้ารหัส` / `ถอดรหัส` / encrypt) for Base64 and JWT payload decoding.
  - Distinguish **extracted JWT** (compact 3-part token sent for signature verification) from **decoded JWT payload** (JSON read after decoding).
- **Stage Chrome & Playback (match `CdnWalkthrough.astro` & `AuthWalkthrough.astro`):**
  - Top-right `.wt-scope-tag`: dotted emerald pill (`border: 1px dotted rgba(52, 211, 153, 0.45)`, `background: rgba(16, 185, 129, 0.1)`, `padding: 3px 9px`).
  - Smooth per-scene `.wt-bar i` progress bar (`100ms` ticks, `0% → 100%`, `linear-gradient(90deg, #3b82f6, #93c5fd)`).
  - Dotted `.wt-actions` bar (`border-top: 1px dotted rgba(191, 219, 254, 0.22)`, `background: rgba(6, 16, 48, 0.65)`) with solid `#3b82f6` primary `✦ Play` / `✦ Pause` / `✦ Replay` (`min-width: 102px`) plus dotted `← Back` and `Next →`.
  - `.wt-strip` header bar: blue `[01]` badge (`.wt-num`), scene strip/title (`.wt-kt-text`), and right-aligned `Scene 1 / N` counter (`.wt-step-count`).
  - `.wt-cap` bilingual caption box with bold title (`#f1f5f9`), EN (`#dbeafe`), and TH (`#94a3b8`).
  - Numbered square `.wt-dot` buttons (`32×30px`, `1..N`, `1px dotted`) with `aria-current="true"` selection-blue active glow.
  - Auto-play once on scroll (`IntersectionObserver`, `threshold: 0.45`), stop cleanly at the last scene with `Replay`, and respect `prefers-reduced-motion`.
- **Dialogue Bubbles & Character Desks:**
  - Speech bubbles use seamless `<path>` shapes: Katie left (solid `#3b82f6`, `rgba(12, 29, 82, 0.78)`), Jimmy right (dashed `#34d399`, `rgba(6, 30, 48, 0.72)`).
  - Seated character desks include a solid dark-navy front panel (`#081433`) hiding the sprite's legs below the desktop, with props sitting flush on the tabletop and laptops oriented toward the seated character.
  - Always wrap SVG-positioned animated badges (`.jw-badge`) in an outer `<g transform="translate(...)">` so CSS `transform` keyframes do not override the SVG position.
- **Story / Case-Study Page Header (match `goodbye-saturday-routine.astro` & `adfs-to-jwt.astro`):**
  - `.sky-backdrop`: pure navy vertical gradient `#0c1d52 0% → #03103a 50% → #01071c 100%` (no extra green corner radial glow).
  - `.story-topbar`: `padding-bottom: 14px`, `border-bottom: 1px dotted rgba(191, 219, 254, 0.26)`, right `.story-code` in `#93c5fd` (`opacity: 0.82`).
  - `.story-kicker`: mono `0.74rem`, `letter-spacing: 0.22em`, `#93c5fd`, flanked by `✦ ... ✧` above `<h1>`.
  - `.story-title`: `clamp(1.9rem, 4.6vw, 3rem)`, `font-weight: 600`, `line-height: 1.14`, `#f8fafc`.
  - `.story-lead`: plain uniform `#cbd5e1` prose (no inline `<strong>` or boxed `<code>` chips inside the header lead).
  - `.story-stack-row`: `margin-top: 6px`, `padding-top: 14px`, `border-top: 1px dotted rgba(191, 219, 254, 0.24)`.
  - `.github-link`: `1px dotted rgba(147, 197, 253, 0.5)`, `background: rgba(59, 130, 246, 0.1)`, `padding: 5px 11px`, hover arrow nudge `translate(2px, -2px)`.
- **Content Sections, Dividers & `BEFORE & AFTER` (match `goodbye-saturday-routine.astro` & `adfs-to-jwt.astro`):**
  - Separate distinct body sections with generous vertical spacing (`gap: clamp(36px, 5vw, 56px)`) rather than horizontal divider lines; reserve the scalloped `<DottedDivider />` strictly above the footer.
  - Use `.scope-tag` emerald dotted pills (`border: 1px dotted rgba(52, 211, 153, 0.45)`, `background: rgba(16, 185, 129, 0.1)`, `padding: 3px 9px`) on section headers to match `.wt-scope-tag`.
  - Signature `BEFORE & AFTER` grid: `.compare-before` uses a transparent background with `1px dotted rgba(191, 219, 254, 0.3)` top/bottom borders (`padding-inline: 4px`, `✧` title); `.compare-after` uses tinted blue glass (`rgba(59, 130, 246, 0.16)`), `2.5px solid #3b82f6` left/right rails, subtle inset blue glow, `✦` title, and glowing circular `.selection-handle` nodes at top-left (`.handle-tl`) and bottom-right (`.handle-br`).
- **Anonymization:** Never expose real organization names, internal domains, server names, or secrets in public portfolio pages.
