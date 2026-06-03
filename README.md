# Portfolio — bdsn.club recreation

A faithful, motion-rich recreation of the homepage of
[bdsn.club](https://www.bdsn.club/) (Balavignesh, Senior Product Designer),
built as a single-page Next.js app. All images are generic placeholders and all
external links point to `#` so you can drop in your own content.

## Tech stack

- **Next.js 16** (App Router, TypeScript) + **React 19**
- **Tailwind CSS v4** for styling + design tokens (`app/globals.css`)
- **GSAP 3** + **ScrollTrigger** (`@gsap/react` `useGSAP`) — text reveals, scroll
  highlight, parallax zoom
- **Lenis** — smooth scrolling, synced to GSAP via `gsap.ticker`
- **Framer Motion** — custom cursor, preloader, menu overlay, magnetic buttons
- **next/font** (Inter), `clsx` + `tailwind-merge`

## Run it

```bash
npm install      # if you haven't already
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## Where to edit content

Everything is searchable by `// TODO:` comments. Key spots:

| What | File |
| --- | --- |
| Page title / meta | `app/layout.tsx` |
| Hero headline, subline, name, location, live clock | `components/Hero.tsx` |
| Projects (titles, descriptions, images) | `components/Work.tsx` → `PROJECTS` |
| Contact headline, bio, social links | `components/Contact.tsx` |
| Footer copyright / back-to-top | `components/Footer.tsx` |
| Side tab (monogram + "Honors") | `components/RightTab.tsx` |
| Menu links | `components/MenuOverlay.tsx` → `ITEMS` |
| Colors, fonts, display type scale | `app/globals.css` (`@theme`) |

### Images

Placeholders live in `public/`:

- `placeholder-wide.svg` — project backgrounds
- `placeholder-portrait.svg` — the contact portrait

Swap these files (or change the `src` paths in `Work.tsx` / `Contact.tsx`) for
your own assets. They are rendered with `next/image`; for raster images you can
remove the `dangerouslyAllowSVG` option in `next.config.ts`.

## Structure

```
app/
  layout.tsx        # fonts + global chrome (SmoothScroll, Preloader, Cursor, RightTab, Menu)
  page.tsx          # Hero · Work · Contact · Footer
  globals.css       # design tokens + base styles
components/
  SmoothScroll.tsx  # Lenis + GSAP ScrollTrigger sync (exposes useLenis())
  Preloader.tsx     # 0→100 counter + curtain wipe
  Cursor.tsx        # dot/ring custom cursor (desktop only)
  RightTab.tsx      # fixed mint "W. / Honors" side tab
  MenuOverlay.tsx   # full-screen menu (opened by the hero dots button)
  Hero.tsx  Work.tsx  Contact.tsx  Footer.tsx
  providers/UIProvider.tsx
  ui/               # RevealText, ScrollHighlightText, MagneticButton, AnimatedLink
lib/
  gsap.ts           # registers ScrollTrigger once
  utils.ts          # cn()
  preloader.ts      # preloader → hero reveal hand-off
```

## Accessibility & motion

All animation respects `prefers-reduced-motion`: smooth scroll, the custom
cursor, parallax and reveals are disabled / shown in their final state. The
custom cursor and magnetic buttons are also disabled on touch / coarse-pointer
devices.
