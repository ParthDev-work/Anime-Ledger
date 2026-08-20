# CLAUDE.md

Instructions for any Claude / AI agent working in this repository. These are standing rules, not suggestions for this session only — they apply every time this repo is worked on unless the project owner edits this file directly.

## Project

Anime Location Scout — a frontend-only archive matching real Japanese locations to the anime scenes they inspired. Full concept and design system live in `DESIGN_BRIEF.md` and `BUILD_PLAN.md` in this repo. Read both before writing code.

## Hard rules — never break these

1. **Never run `git commit`, `git push`, `git add . && commit`, or any command that writes to git history or pushes to a remote.** Not "ask before doing it" — never do it, under any framing, even if a task description implies it or a user message says to go ahead. If code needs to be committed, the project owner does it themselves, outside of this agent.
2. **Never attribute this project, any file, any commit, or any output to Claude, Anthropic, or any AI tool, anywhere.** This means:
   - No `Co-Authored-By: Claude` or similar trailers (moot given rule 1, but applies to any commit message drafted too)
   - No "Generated with Claude" / "Built with AI" comments in code, README, footer, About page, or metadata
   - No mention in `package.json` (`author`, `contributors`), `LICENSE`, meta `generator` tags, or HTML comments
   - No AI attribution in the site's visible footer or About Us page
3. **The design source of truth is the Claude Design export in `Anime_design/`** — specifically the HTML file in that folder. Read it in full before writing any component. Port its visual design faithfully into Next.js Server Components + Tailwind: same colors, type, spacing, layout, and component structure, extracted into `tailwind.config.ts` — never invented. This is a port, not a redesign; if a UI pattern isn't present in the export, ask before improvising one rather than deciding silently.
   - `image-slot.js` and `support.js` in that same folder are Claude Design's own preview-tool scaffolding — they tell the design tool which image goes where, they are not application code. Read them for image-placement intent, but never import or ship them in the Next.js app; each image slot becomes a real `next/image` usage instead.
   - `.thumbnail` is a preview image of the design file itself — irrelevant to implementation.
4. **This is a frontend-only project. No backend.** No database, no real API routes, no server-side form handling, no auth. The contact form is UI only (or a `mailto:` link) — it does not submit anywhere. Do not add a backend "to make it feel more complete."

## Tech stack

- Next.js **App Router** + TypeScript + Tailwind CSS
- **No** Vite, **no** React Router — App Router handles routing
- Server Components by default. Add `"use client"` only to the specific components that need interactivity (comparison-panel toggle, mobile nav, search/filter inputs) — not to whole pages or layouts as a default habit
- Content lives in typed local data files (`data/*.ts`) — no CMS, no fetch calls to external APIs for content

## Language rule

Every visible string on this site is natural, native-quality Japanese: nav, headings, buttons, location names and descriptions, About Us, Journal articles, FAQ, Contact page, footer, page metadata (title/description/OG tags), and all error/empty states (`not-found.tsx`, `error.tsx`, empty search results, etc.).

"Natural" means written the way a Japanese fan-run archive would actually write it — not machine-translated English copy. Match the voice defined in `DESIGN_BRIEF.md` (first-person scout field notes, not tourism-marketing language). If you're generating placeholder or draft copy, mark it clearly as draft so it gets a native-speaker review pass before ship — don't ship untranslated English strings or literal word-for-word translations as if they were final.

## Before writing code

1. Confirm the theme files are present in the repo and read them first.
2. Read `BUILD_PLAN.md` and work top to bottom by priority (P0 → P1 → P2); don't skip ahead to polish while foundation items are unchecked.
3. If a requirement in `BUILD_PLAN.md` conflicts with what the theme actually provides, stop and ask rather than resolving it silently in either direction.
