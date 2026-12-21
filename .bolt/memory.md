# Project memory

## Product intent & audience

- Pitch deck for **Elementa Wellness & Adventure Retreat**, an integrated wellness, education, neuroscience, and outdoor-adventure destination on the Sooke waterfront, British Columbia.
- Audience: investors and stakeholders evaluating the financial opportunity.
- 25 slides: cover, vision, differentiation, pricing, agenda (TOC), principles, asset tiles, comparison panels, itinerary, launch plan, financial section, closing pillars.
- Five section dividers: Vision & Mission, Location & Property, Business Opportunity, Products & Services, Financials & The Ask.

## Brand personality & voice

- Professional, credible, data-driven tone suited for financial investment pitching; clarity and trustworthiness over flashiness.

## Visual design & UX direction

- Decks authored via `deck.json` and `src/styles/tokens.css`; layout props per `src/data/layoutProps.ts`; structure governed by `.bolt/skills/slides/SKILL.md`.
- Cover title keeps accent-color highlighting on "Wellness & Adventure".
- TOC/agenda rows clickable in interactive mode (pointer cursor, Tab + Enter); plain text in static exports; entries carry target slide IDs.
- Financial section: headline-number slide ($430K), Use of Funds table, operating-costs table with 40%/60%/100% occupancy scenarios, bar chart of operating balance by occupancy with three takeaways.

## Decisions, constraints & rationale

- Framework: Vite + React. Preserve built-in `resolve.tsconfigPaths: true`; do not add `vite-tsconfig-paths`. Use `@/` alias for imports (per `.bolt/prompt`).
- Titles/headings use Title Case with small words lowercase mid-title; proper nouns capitalized (Elementa, Sooke, BrainStim, Stickleback Eatery, Rush Adventures, Adrift Floating Sauna).
- "Cooper's Cove" fully removed; closing footer: "Elementa Wellness Adventure Retreat · 5449 Sooke Road, Sooke, BC".
- **Deployment: GitHub Pages, deploy-from-branch (no GitHub Actions — user explicitly requested no Actions).** Build outputs to `docs/` folder, committed to repo; Pages Source = "Deploy from a branch", branch `main`, folder `/docs`. Workflow file removed.
- Domain: subdomain `finance.elementahealing.com`. Build uses relative paths, so works under subdomain unchanged; CNAME file lives in `docs/`.
- Rationale for subdomain: one GitHub Pages site serves one custom domain; main domain would need a separate repo/deployment.
- **Maintenance implication:** since Pages serves committed `docs/`, deck changes require rebuilding and re-committing `docs/`. Site content is bundled at build time (no runtime fetch of `deck.json`), so `docs/` is self-contained.
- Financial slides (16–20) adapted from user-attached deck to Elementa naming/heading style.
- Deck validates: 25 slides, sequential positions, no duplicate IDs, all agenda links resolve; build passes.

## Open questions & assumptions

- User-side setup pending: set Pages source to branch `/docs`, set custom domain, and DNS CNAME record `finance` → `<user>.github.io`; HTTPS cert auto-issues after verification.
- Whether `elementahealing.com` main domain will be served by a separate repo — unresolved.
- Cover title retains ampersand ("Wellness & Adventure") while other slides omit it — inconsistency not flagged by user.
- Concrete brand colors/typography tokens in `src/styles/tokens.css` not yet inspected.
- Financial figures ($430K ask, occupancy scenarios) from the attached source deck; unverified against current Elementa numbers.