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
- **Deployment: GitHub Pages, deploy-from-branch with a FLAT site in the repo root of `main` — user explicitly rejected `docs/` folder builds and GitHub Actions.** Built `index.html` + `assets/` (CSS/JS) sit at the root alongside `CNAME` and `.nojekyll`.
- Build mechanics: source entry renamed to `index.src.html`; Vite builds from it and a post-build step **copies** (not renames — a rename breaks repeat builds) the output to root `index.html`, keeping the source intact.
- Dev server opens the editing studio from the source entry (`index.src.html`), not the built `index.html`, so the studio still works in preview.
- Rationale for root publishing: root previously contained raw dev files causing a MIME error under Pages; now the root is the finished site.
- Domain: subdomain `finance.elementahealing.com`; build uses relative paths so it works unchanged under the subdomain.
- **Maintenance implication:** deck changes require a rebuild and committing updated root files to `main`. Content is bundled at build time (no runtime fetch of `deck.json`); root is self-contained.
- Financial slides (16–20) adapted from user-attached deck to Elementa naming/heading style.
- Deck validates: 25 slides, sequential positions, no duplicate IDs, all agenda links resolve; build verified to repeat cleanly.

## Open questions & assumptions

- User-side setup: Pages source must be "Deploy from a branch" → `main` → `/ (root)`; custom domain and DNS CNAME record `finance` → `<user>.github.io`; HTTPS cert auto-issues after verification.
- Whether `elementahealing.com` main domain will be served by a separate repo — unresolved.
- Cover title retains ampersand ("Wellness & Adventure") while other slides omit it — inconsistency not flagged by user.
- Concrete brand colors/typography tokens in `src/styles/tokens.css` not yet inspected.
- Financial figures ($430K ask, occupancy scenarios) from the attached source deck; unverified against current Elementa numbers.