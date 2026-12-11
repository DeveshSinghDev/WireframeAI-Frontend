# Design: WireframeAI

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: atmospheric
- Shape of the first page: app screen — workspace index in a 240px rail plus main body
- Theme: Ribbon, two-in-the-morning default; warm paper light mode on the same hue-68 anchor
- Axes: quiet paper ground / machined rows / one amber signal · posture: none (app screen)
- Signature: the product's own objects as a machined Ribbon of rows, not a card grid

## Tokens
`tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(13.2% 0.022 258);  --color-paper-2: oklch(16.4% 0.022 258);  --color-paper-3: oklch(20% 0.022 258);
  --color-ink: oklch(93.5% 0.012 85);  --color-ink-2: oklch(84% 0.012 85);  --color-muted: oklch(72% 0.02 255);  --color-rule: oklch(27% 0.022 258);
  --color-accent: oklch(82% 0.095 68);  --color-accent-ink: oklch(20% 0.03 62);  --color-focus: oklch(86% 0.11 68);
  --font-display: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;  --font-body: "Figtree", ui-sans-serif, system-ui, sans-serif;  --font-outlier: "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 20px;  --radius-pill: 999px;  --rule-hair: 1px;  --shadow-card: none;
}
```
The spacing scale (2/4/8/12/16/24/40/64/96/144), type scale (0.75 → 2.074rem), easings and durations live in `tokens.css`.

## Controls
- Primary: filled `--color-accent` with `--color-accent-ink` · pill radius · 40px min height
- Secondary: quiet text on transparent, same radius and height; danger is outlined, never a second filled primary
- Focus: 2px `--color-focus` at 2px offset on every interactive element

## Motion
- Character: calm — `--dur-micro` (120ms) and `--dur-short` (220ms), one property per transition, no orchestration; under reduced motion everything ends at once.

## Variants
- Light mode (`[data-mode="light"]` in `src/dashboard.css`): paper `oklch(98.5% 0.01 82)`, paper-2 `oklch(95.8% 0.012 82)`, paper-3 `oklch(92.3% 0.014 82)`, ink `oklch(18% 0.006 80)`, ink-2 `oklch(30% 0.008 80)`, muted `oklch(47% 0.012 80)`, rule `oklch(89.5% 0.011 82)`, accent `oklch(55% 0.12 68)`, accent-ink `oklch(98.5% 0.006 85)`, focus `oklch(52% 0.14 68)`. Hue stays 68; the paper warms instead of switching to Ribbon's dawn teal.
- Type is split by role: display face on headings only, body face on labels, rows and data. No tracked caps on table or row heads.

## Exports
`tokens.css` in this project. Tailwind, DTCG or shadcn blocks are added here on request, per `export-formats.md`.
