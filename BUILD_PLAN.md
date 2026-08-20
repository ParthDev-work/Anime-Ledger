# Build Plan — Anime Location Scout (Frontend Only)

Companion to `DESIGN_BRIEF.md` (visual system, voice) and `CLAUDE.md` (standing rules for this repo). This plan assumes: Next.js App Router, TypeScript, Tailwind, Server Components by default, no backend, entire site in natural Japanese.

**Design source:** `Anime_design/` contains a Claude Design export — the HTML file in that folder is the canonical visual reference for the entire site. This is not a Tailwind theme package or a component library; it's a static mockup that has to be ported into the actual stack. Two other files in that folder are Claude Design's own preview-tool scaffolding, not application code:

- `image-slot.js` — shows which image goes in which spot inside the design tool's preview. Read it to understand image placement intent; do not import it into the Next.js app.
- `support.js` — Claude Design preview scaffolding. Same rule: reference only, never shipped.
- `.thumbnail` — a preview thumbnail of the design file itself. Ignore it for implementation.

---

## P0 — Foundation

- [ ] Read the exported HTML file in `Anime_design/` in full before writing any component
- [ ] Extract design tokens by hand from that HTML/CSS — colors, font stacks, type scale, spacing scale, border-radius, shadow values — and write them into `tailwind.config.ts` as the single source of truth. Nothing gets invented outside what's actually in the export.
- [ ] Next.js App Router scaffold: `app/`, `data/`, `lib/`, `components/`
- [ ] Rebuild the export's layout as Next.js Server Components + Tailwind — a faithful port (same hierarchy, same spacing, same visual components translated to JSX), not a reinterpretation
- [ ] Root layout (`app/layout.tsx`) with header/nav and footer, built from the ported components
- [ ] Wherever the export uses an image-slot placeholder, replace it with real `next/image` usage — decide the actual image source per slot, especially the 作中/現地 comparison pair
- [ ] TypeScript types for core entities: `Location`, `Series`, `JournalEntry` (`lib/types.ts`)
- [ ] Data layer stubs: `data/locations.ts`, `data/series.ts`, `data/journal.ts` — typed, empty or minimal seed data to start

**Done when:** `npm run dev` boots clean, the rebuilt homepage is a faithful visual match to the exported HTML (not a reinterpretation of it), every color/font/spacing value in the codebase traces back to a token pulled from the export, `tsc --noEmit` passes with strict mode, and neither `image-slot.js` nor `support.js` appears anywhere in the shipped app code.

---

## P1 — Core pages and functionality

Route-by-route. Everything Server Component by default; only the specific interactive piece in a page becomes `"use client"`.

| Route | Purpose | Client interactivity needed |
|---|---|---|
| `app/page.tsx` | Home — index-card/corkboard grid of locations, hand-drawn-map style nav entry point | Map hover/pin interaction (small client island) |
| `app/locations/page.tsx` | Locations index — browsable, filterable by series/prefecture | Filter/search controls |
| `app/locations/[slug]/page.tsx` | Location detail — the two-panel album-spread comparison, verification stamp, ticket-stub metadata (station, coords, episode ref), scout's field note | The comparison toggle/interaction only |
| `app/series/page.tsx` | Series index | — |
| `app/series/[slug]/page.tsx` | Route page — numbered stops along that anime's real-world route | — |
| `app/about/page.tsx` | About Us | — |
| `app/journal/page.tsx` | Journal index | — |
| `app/journal/[slug]/page.tsx` | Journal article detail | — |
| `app/faq/page.tsx` | FAQ | Possibly an accordion — client island only for the toggle |
| `app/contact/page.tsx` | Contact — **UI only**, no submission handler; either a disabled/decorative form matching the theme or a `mailto:` link | Form field state only, no submit action |
| `app/not-found.tsx` | 404 | — |
| `app/error.tsx` | Error boundary | — |
| `app/loading.tsx` (+ per-route where useful) | Loading states | — |

Also in this phase:

- [ ] `generateMetadata` per route — Japanese title, description, OG tags
- [ ] Footer content (nav links, site description, no AI attribution per `CLAUDE.md`)
- [ ] Empty states: no search results, series with no confirmed locations yet, journal with no entries in a filter — each needs real Japanese copy, not a blank screen
- [ ] All copy across every page is natural Japanese — no lorem ipsum, no leftover English labels, no literal machine-translated phrasing

**Done when:** every route above exists and renders; the only Client Components in the tree are the specific interactive islands listed (comparison toggle, filters, mobile nav, FAQ accordion) — not entire pages; every visible string is Japanese and matches the field-note voice from `DESIGN_BRIEF.md`; site is responsive down to mobile; no backend calls anywhere in the codebase.

---

## P2 — Polish

- [ ] Motion: page-turn / photo-settling transitions, restrained hover states (corner-lift, not scale+glow) — per `DESIGN_BRIEF.md`
- [ ] Texture pass: paper grain, low-opacity halftone, hard-edged offset shadows — confirm nothing uses blur/glass
- [ ] Ruby/furigana on location names where real usage would have it
- [ ] Native-Japanese-speaker review pass on all copy (flag anything drafted as placeholder in P1 for this pass)
- [ ] Social preview / OG images per major page

**Done when:** visual output matches `DESIGN_BRIEF.md`'s avoid-list (nothing glassmorphic, no bouncy motion, no soft ambient shadows); a native speaker has signed off on copy naturalness, not just grammatical correctness.

---

## Explicitly out of scope

- Any backend: database, auth, real form submission, API routes for content
- Any i18n/locale switching — this is a Japanese-only site, not a bilingual one, so skip `next-intl` or locale routing entirely
- Any new visual design decisions outside what the Claude Design export already defines
- Shipping `image-slot.js` or `support.js` as-is anywhere in the app — they're Claude Design preview scaffolding, not production code
- Git commits or pushes of any kind (see `CLAUDE.md`)
