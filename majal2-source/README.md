# Majal — oud and attar house

A brand-introduction page for a perfume house. Vite + React 18 + TypeScript (strict), one
stylesheet, the flacon and every other visual drawn in SVG. No photography, no people, no
generated imagery.

## Live build

https://abdullahsameh10.github.io/hero-lab/majal-hero.html is the production build produced by
`npm run build` and published as a single self-contained file.

## Source

```
majal2-source/
  index.html          Vite entry (mounts #root)
  package.json        scripts: dev / build / typecheck
  tsconfig.json       strict TypeScript, react-jsx
  vite.config.ts      react plugin + single-file output, relative base
  src/main.tsx        React entry
  src/App.tsx         the page: Nav, Hero, Flacon (SVG), stats, cards, marquee
  src/styles.css      the whole design system in one file
```

## Run it

```bash
npm install
npm run dev
npm run typecheck
npm run build
```
