# Project memory

## Product intent & audience

- Pitch deck for **Elementa Wellness & Adventure Retreat**, an integrated wellness, education, neuroscience, and outdoor-adventure destination on the Sooke waterfront, British Columbia.
- Audience: investors, stakeholders evaluating the financial opportunity.
- Deck is 25 slides: cover, vision, differentiation, pricing, agenda (TOC), principles, asset tiles, comparison panels, itinerary, launch plan, financial section, closing pillars.
- Five section dividers: Vision & Mission, Location & Property, Business Opportunity, Products & Services, Financials & The Ask (Section 06).

## Brand personality & voice

- Professional, credible, data-driven tone suited for financial investment pitching.
- Clarity and trustworthiness emphasized over flashiness.

## Visual design & UX direction

- Decks authored via `deck.json` and `src/styles/tokens.css`; not hand-coded JSX per slide.
- Layout props follow schema in `src/data/layoutProps.ts`; slide structure governed by `.bolt/skills/slides/SKILL.md`.
- Cover page title uses accent-color highlighting on key phrase ("Wellness & Adventure") — left as-is even under casing rules (brand styling).
- TOC/agenda rows are clickable in interactive mode (pointer cursor, keyboard-accessible Tab + Enter); plain text in static exports (PDF).
- Navigation function in deck context for programmatic slide jumping.
- Deck title appears in browser tab and PDF export metadata.
- Financial section uses: headline-number slide ($430K), Use of Funds table, operating-costs table with 40%/60%/100% occupancy scenarios, and a bar chart of operating balance by occupancy with three takeaways.

## Decisions, constraints & rationale

- Framework: Vite + React.
- Preserve built-in `resolve.tsconfigPaths: true`; do not add `vite-tsconfig-paths`. Use `@/` alias for imports.
- Global/authoritative instructions live in `.bolt/prompt`; not duplicated here.
- **All titles/headings use Title Case** with prepositions and small words lowercase mid-title; first/last words always capitalized. Proper nouns stay capitalized: Elementa, Sooke, BrainStim, Stickleback Eatery, Rush Adventures, Adrift Floating Sauna. Cover highlighted phrase untouched.
- "Cooper's Cove" fully removed from deck; slides use "Elementa Wellness Adventure Retreat" (no ampersand). Closing slide footer: "Elementa Wellness Adventure Retreat · 5449 Sooke Road, Sooke, BC".
- **Deployment target: GitHub Pages** with custom domain `elementahealing.com`; GitHub Actions workflow (`.github/workflows/deploy.yml`) builds/deploys `dist/` on sync to `main`; `.nojekyll` and CNAME included in output; `dist/_redirects` (Netlify-hosting artifact) intentionally absent — not a build failure.
- MIME-type error root cause: Pages served raw source instead of built `dist/`; fixed by setting Pages source to "GitHub Actions".
- TOC entries tagged with target slide IDs to enable in-deck navigation to section dividers.
- **Financial section (slides 16–20) imported from a user-attached separate deck**, placed after Launch Plan and before closing slides, adapted to Elementa naming and heading style: divider ($430K ask), Use of Funds ($430,000 breakdown), Estimated Operating Costs, Operating Balance by Occupancy. Agenda updated with clickable "Financials & The Ask" entry.
- Deck validates: 25 slides, sequential positions, no duplicate IDs, all agenda links resolve; build passes.

## Open questions & assumptions

- User still needs one-time GitHub setup: repo Settings → Pages → Source → "GitHub Actions".
- Cover title retains ampersand ("Wellness & Adventure") while other slides omit it — inconsistency not flagged by user.
- Concrete brand colors and typography tokens not yet inspected from `src/styles/tokens.css`.
- Financial figures ($430K ask, occupancy scenarios) came from the attached source deck; whether they reflect current Elementa numbers is unverified.