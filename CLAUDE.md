# CLAUDE.md

Guidance for Claude Code in this repository.

## What this is

Ryan Denny's portfolio, a static Astro site deployed to GitHub Pages. **A push to `master` deploys the live site** (`.github/workflows/deploy.yml`), so never push `master` without the owner's OK.

## Commands

```bash
npm run dev       # dev server
npm run build     # static build into dist/
npm run og        # redraw public/og/*.png from scripts/og.mjs (headless Edge or Chrome)
```

There is no test or lint setup.

## Structure

- `src/config.ts`: the home page's content and shared facts. Figures must match the owner's LinkedIn profile; don't invent or round them differently.
- `src/layouts/Base.astro`: head (description, canonical, Open Graph and Twitter tags), the lacquer-case header and footer, font imports.
- `src/layouts/CaseStudy.astro`: case-study frame, for personal projects only. Each case study has the same sections: problem, architecture, evaluation, what went wrong, results.
- `src/components/Diagram.astro`: architecture diagrams as inline SVG, with a wide and a tall layout (the tall one shows below 700px).
- `src/pages/index.astro`, `src/pages/work/*.astro`: the pages.
- `scripts/og.mjs`: the 1200x630 Open Graph cards. Update a card's text there when a page's headline figures change, then run `npm run og`.

## Design rules

The site uses the owner's designtheory language (`C:\Projects\designtheory\design-language`), applied as ClaimLens applies it (`C:\Projects\claimlens\docs\DESIGN.md`). Only decided parts are used:

- Paper inside a dark lacquer case by day, Slate by night, following the system theme. Tokens give the Daylight value first in `light-dark()`.
- Gold marks the owner's work only: the gilt seam on the three proof records and on a case study's title. Never on chrome.
- Cinzel for the site name, section titles and a case study's title; IBM Plex Sans for text; JetBrains Mono for figures.
- The damask (quiet step, 60x80, gold dust in the case) and the Tyrian rubric, shared with ClaimLens by the owner's choice. The rubric marks the way through a page (title line, step numbers, link underlines, current section); it is never a state or a fill.
- No signal colours: the site has no live state. The one main action on a screen is a block of ink; other buttons are hairlines.
- Keep it static and fast: no client-side JavaScript, no loading screens, no scroll effects. It must work at 360px wide.

## Content rules

- Never put the owner's email, phone number or birthday on the site.
- Nothing that could reflect badly on an employer, and no employer internals. For Jeex Innovations the site has only the experience entry and the one result on the home page: no data problems or defects, internal systems, data volumes, clients, processes or team structure. There is deliberately no Jeex case study; ask before adding anything about Jeex.
- Plain, specific wording. No buzzwords.
