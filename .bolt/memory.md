# Project memory

## Product intent & audience

- Pitch deck for **Elementa Wellness & Adventure Retreat**, an integrated wellness, education, neuroscience, and outdoor-adventure destination on the Sooke waterfront, British Columbia.
- Audience: investors, stakeholders evaluating the financial opportunity.
- Deck is 25 slides: cover, vision, differentiation, pricing, agenda (TOC), principles, asset tiles, comparison panels, itinerary, launch plan, financial section, closing pillars.
- Five section dividers: Vision & Mission, Location & Property, Business Opportunity, Products & Services, Financials & The Ask.

## Brand personality & voice

- Professional, credible, data-driven tone suited for financial investment pitching.
- Clarity and trustworthiness emphasized over flashiness.

## Visual design & UX direction

- Decks authored via `deck.json` and `src/styles/tokens.css`; layout props follow schema in `src/data/layoutProps.ts`; structure governed by `.bolt/skills/slides/SKILL.md`.
- Cover title keeps accent-color highlighting on key phrase ("Wellness & Adventure") — brand styling, left as-is.
- TOC/agenda rows clickable in interactive mode (pointer cursor, Tab + Enter); plain text in static exports.
- Financial section: headline-number slide ($430K), Use of Funds table, operating-costs table with 40%/60%/100% occupancy scenarios, bar chart of operating balance by occupancy with three takeaways.

## Decisions, constraints & rationale

- Framework: Vite + React. Preserve built-in `resolve.tsconfigPaths: true`; do not add `vite-tsconfig-paths`. Use `@/` alias for imports.
- Global/authoritative instructions live in `.bolt/prompt`; not duplicated here.
- **Titles/headings use Title Case** with prepositions/small words lowercase mid-title; proper nouns capitalized (Elementa, Sooke, BrainStim, Stickleback Eatery, Rush Adventures, Adrift Floating Sauna).
- "Cooper's Cove" fully removed; slides use "Elementa Wellness Adventure Retreat". Closing footer: "Elementa Wellness Adventure Retreat · 5449 Sooke Road, Sooke, BC".
- **Deployment: GitHub Pages via GitHub Actions** (`.github/workflows/deploy.yml` builds/deploys `dist/` on push to `main`); `.nojekyll` and CNAME in output; no `dist/_redirects` (not a failure).
- **Domain changed: this repo now targets subdomain `finance.elementahealing.com`** (was main domain `elementahealing.com`). Build uses relative paths, so works under subdomain without changes. CNAME file updated accordingly.
- Subdomain setup rationale: one GitHub Pages site serves one custom domain; the main domain requires a separate repo/deployment if it hosts different content.
- User-side requirements communicated: CNAME DNS record for `finance` → `<user>.github.io`; repo Pages custom domain set to `finance.elementahealing.com`; HTTPS cert auto-issued after verification.
- MIME-type error root cause (earlier): Pages served raw source; fixed by setting Pages source to "GitHub Actions".
- TOC entries carry target slide IDs for in-deck navigation; agenda has clickable "Financials & The Ask" entry.
- Financial slides (16–20) imported from user-attached deck, adapted to Elementa naming and heading style.
- Deck validates: 25 slides, sequential positions, no duplicate IDs, all agenda links resolve; build passes.

## Open questions & assumptions

- User must complete DNS setup (CNAME record) and repo Pages custom-domain config for `finance.elementahealing.com`; DNS propagation/HTTPS cert may take up to an hour.
- Whether `elementahealing.com` main domain will be served by a different repo/site — unresolved; same repo cannot serve both domains.
- Cover title retains ampersand ("Wellness & Adventure") while other slides omit it — inconsistency not flagged by user.
- Concrete brand colors and typography tokens not yet inspected from `src/styles/tokens.css`.
- Financial figures ($430K ask, occupancy scenarios) came from the attached source deck; whether they reflect current Elementa numbers is unverified.