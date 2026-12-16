# Monetunes hero

A recreation of the hero on [monetunes.com](https://www.monetunes.com): the header with its navigation and the first screen (headline, artist search, society hub diagram and the logo strip), built with React, TypeScript, Tailwind CSS v4 and Framer Motion on Vite.

**Live:** https://monetunes-hero-gamma.vercel.app

## Run

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run lint      # oxlint
```

Deploys to Vercel as a static Vite app: every push to `main` goes to production. `vercel.json` only adds a one-year immutable cache for the hashed files in `/assets/`.

## Structure

```
src/
  main.tsx, App.tsx           entry and page shell (header, main, demo dialog)
  index.css                   Tailwind, design tokens (@theme), Inter faces, base styles
  styles/society-hub.css      keyframes of the hub diagram
  data/                       navigation links, society logos and hub geometry
  hooks/                      useScrolled (header background), useDismiss (Escape / click outside)
  lib/                        cn() class merger, shared motion presets
  components/
    ui/                       Button, Chevron, DemoDialog
    layout/                   Header, UseCasesMenu, MobileMenu, Logo
    hero/                     Hero, HeroHeading, SearchForm, SocietyHub, SocietyMarquee
```

Copy, links and the hub geometry live in `src/data`, so components only take care of layout and behaviour.

## Worth knowing before you change things

- **Source of truth is the live site.** Colours, sizes, spacing, the hub SVG geometry and its animation timings were read from the live DOM and CSS, not eyeballed. The hub animation plays 1.35× slower than the original (`TIME_SCALE` in `SocietyHub.tsx`). Tailwind's default breakpoints are kept because the original uses them. On portrait tablets (`md`) the diagram sits centred under the text; from `lg` the two columns sit side by side, centred vertically up to `xl`. One deliberate change: the desktop navigation starts at `xl` (1280 px) instead of `lg`, because the full header needs about 1160 px and on the live site it runs off the screen at 1024 px.
- **Assets come from monetunes.com.** Inter (Latin subset, weights 400–800, the same WOFF2 files the site self-hosts), the logo, hub icons and favicons. The 12 society logos are 1080×1080 PNGs on Contentful; they are fetched once as 160 px WebP (3–8 KB each instead of hundreds of KB).
- **Animation split.** Framer Motion runs the entrance only: background glow, headline word by word, subheading, search block, diagram and logo strip, staggered over ~1 s. The looping effects (comets in the hub, marquee) are plain CSS keyframes, so they cost no JavaScript per frame. `LazyMotion` + `m.*` load only the DOM animation features.
- **One timing for state changes.** Hovers, focus rings, the header background, menus and the dialog all use 300 ms with an ease-out-cubic curve (`--default-transition-duration` / `--default-transition-timing-function` in `@theme`, `stateTransition` for Framer Motion); the native `<dialog>` fades in and out with `@starting-style`.
- **Reduced motion.** `MotionConfig reducedMotion="user"` keeps fades and drops movement; the comets, ring pulses and marquee stop under `prefers-reduced-motion`.
- **Accessibility.** Real `<a>` links styled as buttons (the original nests `<button>` in `<a>`), the "Use Cases" menu is a disclosure with `aria-expanded` / `aria-controls`, Escape and click-outside close it, the search reports its state through an `aria-live` region, the hub SVG has a text alternative and the duplicated marquee copies are `aria-hidden`.
- **Out of scope, stubbed.** The search doesn't call the Monetunes API: it validates the input and shows a status line. "Book a demo" opens a native `<dialog>` that links to the live site instead of embedding the scheduler. The copy in both is a draft pending review.
- **Header.** Transparent at the top, it gets a blurred dark background once the page scrolls. Below 1280 px the menu is the original full-screen panel: it fades in and its items cascade down one by one, and it closes with a single fade (Escape works too). It is portalled into `<body>`, since the header's `backdrop-filter` would trap a fixed child, runs past the bottom of the screen and hides the page underneath once it has faded in, so iOS Safari's floating toolbar never uncovers it.
