# Kerosene — hero

The hero section for the Kerosene studio landing page. Vite + React + TypeScript, no UI
framework, all styling in one stylesheet, all artwork drawn in CSS and SVG (no photography).

## Run it

```bash
npm install
npm run dev        # local dev server
npm run typecheck  # tsc --noEmit
npm run build      # production build -> dist/index.html
```

## How it is built

- `src/App.tsx` — the whole hero, split into `Nav`, `Hero`, `CtaRow`, `StatRow`,
  `StorefrontDevice`, `FloatingCard`, `Marquee`. `Hero` takes typed props (`HeroProps`):
  eyebrow, headline, lead, `Cta[]`, `Stat[]` and the object slot. Content lives in typed
  arrays at the top of the file, not inline in markup.
- `src/styles.css` — one stylesheet, custom properties at the top for the palette.
- `src/main.tsx` — React entry point.
- `vite.config.ts` — React plugin plus single-file output, so `dist/index.html` is one
  self-contained artifact (runtime and CSS inlined). `base` is relative, so the build runs
  from any path.

## Deployed

The production build is published at `https://abdullahsameh10.github.io/hero-lab/react-hero.html`
as a single file, produced by `npm run build`. Nothing is served from this source tree.
