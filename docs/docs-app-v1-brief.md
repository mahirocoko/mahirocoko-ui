# Docs App V1 frontend design brief

Date: 2026-07-16  
Status: dark shared-shell Phase A correction active; awaits Mahiro review  
Owner: Mahiro  
Mode: app-owned overhaul + whole-composition reset  
Frontend-design retention: project-private

> **Foreground correction — 2026-07-16:** Mahiro rejected the first Phase A composition after automated and independent review gates passed. The original multi-chapter landing map below is superseded by [`docs/references/docs-app-layout-reference-audit.md`](references/docs-app-layout-reference-audit.md), based on live Shadcn, Fumadocs, and Intent UI Home/Docs inspection. Preserve the docs-first/app-owned boundaries, but rebuild the front door around one dominant executable system sheet plus a compact system directory. Do not treat the previous render as accepted.

> **Second foreground correction — 2026-07-16:** Mahiro rejected the light reference-driven candidate and explicitly selected a dark-first, Intent UI-informed app system; Manrope Variable with Noto Sans Thai Variable fallback; restrained Mac-product precision; and one shared header/footer across every route. This approval expands Phase A from a landing-local shell into a shared Docs App shell while keeping package source and proof-route behavior frozen. Intent UI remains anatomy/design-system evidence, not source or trade-dress permission.

> **Bounded package reopening — 2026-07-16:** After reviewing the dark implementation, Mahiro explicitly reopened the core color contract. Automatic dark-mode correction was changing selected colors in a way users would not expect. This exception replaces the seed-first default with detailed authored light/dark semantic maps, keeps seed derivation only as explicit/missing-value fallback, and makes diagnostics non-mutating. It does not reopen unrelated component APIs or broad package extraction.

> **Shared mode control — 2026-07-16:** Mahiro requested the app mode switch in the top-right shared header. The Docs App shell now persists Light/Dark selection and restores Light before paint, while Theme Editor previews, Component Specimen mode, and archived visual candidates remain scoped evidence surfaces. Scoped Dialog portals inherit the nearest proof theme rather than leaking the app shell mode into overlays.

## Current reality

### Repo-proven product reality

- `mahirocoko/ui` is a private quality layer for Mahiro's personal React web projects. It is not publication-ready.
- Commit `e66557a` established the first Base UI-backed foundation: `@mahirocoko/theme`, `@mahirocoko/ui`, one Workspace Settings recipe, and a React Router/Fumadocs Core documentation application.
- The package proof owns Button, TextField, Select, Dialog, deterministic theme compilation, runtime application, JSON/CSS/TypeScript projection, contrast diagnostics, and browser gates.
- `/specimen`, `/theme-editor`, `/contract-lab`, `/workspace/settings`, and `/visual/*` are evidence routes. They are not the accepted visual language of the product.
- The current Phase A candidate replaces `/` with an executable system front door and wraps Home, Docs, Component Specimen, Theme Editor, Workspace Settings, Contract Lab, and archived visual routes in one root-owned header/footer.
- `apps/docs` already has the right runtime for the next phase: React Router Framework/file routes, SSR/hydration, Fumadocs Core/MDX, self-hosted Manrope, Noto Sans Thai, and JetBrains Mono, and Playwright coverage.
- Fumadocs UI is not installed. Fumadocs Core owns content/IA capability, not the site appearance.

### Approved direction

- Make the Docs App look and work like a coherent product before expanding the design-system package.
- Treat `/` as the presentation/front-door route of the Docs App rather than creating a separate landing application now.
- The Docs App shell, landing composition, navigation, local controls, and brand expression may be entirely app-owned. It does **not** need to dogfood `@mahirocoko/ui`.
- Freeze unrelated package/component expansion while the Docs App reveals real reuse pressure. The explicit per-mode semantic color correction above is the only currently approved package exception; extract other patterns only after repeated ownership is proven.
- Use a dark near-black canvas, restrained blue accent, hairline rails, connected work surfaces, and compact information density adapted from Intent UI.
- Use `"Manrope Variable", "Noto Sans Thai Variable", ui-sans-serif, system-ui, sans-serif` for application surfaces; retain JetBrains Mono for technical values.
- Apply the owner-approved Mac-product profile through precision, typography, blur, depth, and tactile controls without fake macOS chrome.
- One root-owned header and footer must frame every route; route-local chrome may only provide subordinate context or section navigation.
- The separate active conversation owns `docs/references/visual-language-atlas/`; this brief does not modify or promote that pilot.

### Not established yet

- A final logo or symbol beyond the `mahirocoko/ui` wordmark.
- Public launch, npm installation, pricing, community, external contributors, or release cadence.
- A final visual-language/material system. The Atlas pilot is not saturated and its taste-calibration register still awaits Mahiro foreground review.
- Whether Docs App content will become public or remain a private workshop.
- A production-ready Theme Editor. The current route proves the engine only.

## Brand Read and Taste Thesis

### Brand Read

- **Brand promise:** one owned, evidence-backed quality layer that lets Mahiro carry reliable React behavior and theme decisions between personal products without flattening those products into one house style.
- **Audience and context:** Mahiro first; future consumers are Mahiro's own project repos and any collaborator explicitly given access.
- **Category job:** documentation workspace, reference implementation, and decision record for a private component/theme system.
- **Desired emotional read:** precise, calm, inspectable, and personally authored—not sterile, generic, or performatively technical.
- **Productive tension:** the host application should have a recognizable point of view while the package remains neutral and adaptable.
- **Trust posture:** show real components, state behavior, token consequences, tests, and decisions. Do not substitute marketing adjectives for inspectable proof.
- **Existing identity:** the `mahirocoko/ui` name, blue semantic anchor, Manrope/Noto Sans Thai/JetBrains Mono application typography, proof-first methodology, and explicit separation between app composition and package primitives.
- **Unknown:** final visual heritage, signature assets, and how much warmth/expression Mahiro will approve after Atlas calibration.

### Owner-profile activation

This is a confirmed Mahiro personal Web/App project with materially thin final brand direction, so the owner-approved Mac product profile may act as a **reversible positive prior**, not repo truth. Use its presentation and working-surface principles only where they do not preempt the Atlas:

- quiet canvas and crisp alignment;
- clear surface ownership rather than cards around every region;
- compact working controls with practical targets;
- truthful product proof near the proposition;
- restrained motion that explains state or causality;
- no fake macOS chrome, glass shorthand, generic centered-icon hero, or ornamental desktop scene.

Approved Atlas findings and stronger repo evidence override this prior.

### Taste thesis

`mahirocoko/ui` Docs should feel like a precise personal workshop and visual field guide, so Mahiro can understand, test, and reuse owned decisions with confidence, without becoming a generic SaaS documentation template, a marketing-only art piece, or a fixed house style imposed on every project.

### Signature expression

The product-derived signature relationship is:

```text
source decision → resolved role/state → rendered consequence
```

This relationship should shape the opening composition, examples, navigation vocabulary, and documentation rhythm. It is stronger than an ornamental logo motif because it explains what the product actually does.

**Rejected generic composition:** centered oversized headline → floating dashboard screenshot → repeated feature-card grid. That sequence would hide the system's causal value and could belong to any developer product after a token swap.

### Restraint boundary

- Do not turn proof badges, metrics, code, or monospace text into decorative “developer credibility.”
- Do not use the Atlas as a menu of aesthetics.
- Do not copy Ant Theme Editor, Intent UI, Fumadocs, Linear, Teenage Engineering, Pentagram, or Little by Little trade dress.
- Do not invent package readiness, installation, adoption, or project statistics.

## Design read

- **Surface/job:** one combined presentation and working Docs App.
- **Audience:** Mahiro and trusted users inspecting the private system.
- **Primary action:** understand what the system owns, then enter the relevant documentation or evidence surface.
- **Direction:** app-owned, proof-led, calm but recognizable; presentation routes explain the system while working routes optimize sustained reading and inspection.
- **Constraints:** preserve current functional routes/tests, support SSR and 320px, keep proof truthful, remain usable without motion, and do not force package components into the site shell.

## Mode and preservation boundary

- **Work mode:** approved overhaul of the Docs App visual language.
- **Composition strategy:** whole-composition reset for `/` and `/docs`; local preservation for existing evidence-route behavior until each route receives a separately approved recomposition.
- **Reset trigger:** the current anatomy is a foundation-lab index and cannot serve as a compelling front door or sustained documentation workspace through local styling alone.

### Must preserve

- React Router SSR/hydration and file-route behavior.
- Fumadocs Core/MDX content ownership and search capability.
- Existing proof route URLs, form actions, labels/field ownership, keyboard behavior, and automated tests unless a migration is explicitly planned.
- `/visual/a|b|c` as rejected historical evidence, not live candidates.
- Package API/theme contracts and current contrast/accessibility boundaries.
- Real content provenance and no unsupported release claims.
- The concurrent Atlas directory and its separate owner.

### Approved to change

- `/` structure, copy hierarchy, navigation, and app-owned visual expression.
- `/docs` shell, navigation hierarchy, article rhythm, TOC/search presentation, and responsive composition.
- How proof routes are categorized and linked from the new shell.
- App-local tokens, components, CSS, icons, and motion used only by `apps/docs`.
- Route-level visual ownership so evidence pages do not define the site brand.

### Not approved by this brief

- Deleting or renaming existing proof URLs.
- Changing package public APIs, adding components/variants, or promoting Docs App styles into `packages/ui`.
- Adding a separate landing application, UI framework, font, icon library, or motion engine.
- Publishing, analytics, authentication, billing, or external contribution flows.

## Product-truth audit

| Claim or demonstration | Source | Verified fact | Appropriate proof | Caveat |
| --- | --- | --- | --- | --- |
| Base UI is the private behavior foundation | `docs/decisions/001-foundation-bakeoff.md` | Base UI 1.6.0 won the frozen bake-off | Decision summary + live component state | Do not imply Base UI is public API |
| Theme values resolve deterministically | `packages/theme` tests/compiler | JSON seed resolves to semantic/component values and exports | Small source → role → render demonstration | Do not show fake runtime editing behavior |
| Button meaning and emphasis are independent | `packages/ui/src/button.tsx`, color decision | `color` and `variant` are separate contracts | Compact real matrix or selected cells | Keep full matrix in Lab, not necessarily the landing hero |
| Components preserve interaction/accessibility behavior | UI/browser tests and `/specimen` | Covered states pass current gates | Real focused/open/error/pending examples | Build/tests are not proof of final visual language |
| Recipes remain app-owned | `recipes/workspace-settings` | Recipe imports package components | Architecture relationship and link | One recipe does not establish a broad catalog |
| Package is available for public installation | none | Not established | none | Must not be claimed |

## Information architecture

### Route model

```text
/                         Docs App front door
/docs                     Documentation index/workspace
/docs/foundations/*       Decisions, contracts, accessibility, styling
/docs/components/*        Current package components and states
/docs/theme/*             Theme model, roles, runtime, export
/docs/recipes/*           App-owned compositions when proven

/lab                      Evidence index (new organizational route; optional first pass)
/specimen                 Preserved direct proof route
/contract-lab             Preserved direct proof route
/theme-editor             Preserved engine proof
/workspace/settings       Preserved framework/recipe proof
/visual/a|b|c             Preserved rejected evidence
```

The first implementation may reorganize content and navigation without moving all MDX files or changing direct URLs. Route aliases/migrations require a separate plan only when necessary.

## Landing/front-door composition

The landing is part of the Docs App, not a separate marketing product. Its primary object is one executable system sheet, not a sequence of explanatory chapters.

| Section | User question | Verified product fact | Proof artifact | Surface role | Mobile behavior | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Stable header | Where am I and where can I go? | Docs, components/theme material, and Lab exist | Direct navigation | Quiet orientation | Compact menu preserving Docs and Lab | Verified |
| Concise proposition | What is `mahirocoko/ui`? | Private owned React quality layer | H1, short truth, Docs/Lab actions | Orient without delaying proof | Left-aligned and compact | Revised hypothesis |
| Executable system sheet | What does one system decision actually change? | Theme roles, four components, and Workspace Settings recipe exist | Full-width live Theme → UI → Recipe field | Dominant page object and credibility carrier | Selected one/two-column proof; secondary cells may collapse | Required revision |
| System directory | Where do Theme, Components, Recipes, and Decisions live? | Current docs/evidence routes exist | Compact categorized navigation | Replace separate Ownership/Method chapters | Linear grouped directory | Required revision |
| Documentation handoff | Where do I continue? | Docs and Lab routes exist | Short status + Docs/Lab actions | Restraint, not second thesis | Plain full-width actions | Required revision |

### Opening composition requirement

The first viewport should connect:

1. concise proposition;
2. primary Docs action;
3. the beginning of a real, readable executable system sheet;
4. private/prototype status stated without apology or fake launch language.

The proof must remain inspectable at `390×844`; mobile may select, crop, or defer secondary cells instead of stacking the entire desktop canvas. Live reference rationale and exact keep/adapt/reject decisions are in the layout reference audit.

## Documentation workspace

The Docs route is a working surface, not a continuation of landing-page theater.

### Primary object

The primary object is the current document and its relationship to package source, examples, and decisions.

### Recommended anatomy

- restrained global product header;
- stable documentation navigation grouped by Foundations, Components, Theme, Recipes, and Decisions;
- dominant article surface with readable prose/code rhythm;
- contextual TOC only when article length earns it;
- search attached to documentation scope;
- local source/example/status metadata near the content it describes;
- mobile navigation that collapses context deliberately and returns users to their place.

Avoid wrapping every navigation group, article section, code sample, and metadata item in independent cards. Surface tiers should communicate ownership and depth.

## Evidence/Lab relationship

Lab is a supporting evidence environment, not the site identity.

- Existing proof routes retain their current behavior until separately recomposed.
- Landing and Docs may link to exact proof states where those states support a claim.
- Rejected visual candidates remain labeled historical evidence and should not appear as equal current destinations in primary navigation.
- Diagnostics and exhaustive matrices belong in Lab or contextual disclosures, not the opening composition.

## Reference decisions

### Intent UI and Fumadocs

- **Keep:** component/state completeness, compact control anatomy, readable docs rhythm, search/content IA concepts.
- **Adapt:** local implementation through React Router, Fumadocs Core, and app-owned presentation.
- **Reject:** copied shell, palette, component props, typography, or framework anatomy.
- **Fit:** near-exemplary quality references for bounded jobs, not target brand expressions.

### Ant Design Theme Editor

- **Keep:** visible ownership layers, real preview consequence, scoped reset/change lifecycle, and mature authoring information architecture.
- **Adapt:** use later for the serious Theme Editor product, not as the Landing or Docs visual template.
- **Reject:** exact split, enterprise dashboard preview, token names, controls, or trade dress.
- **Fit:** exemplary authoring anatomy; near-miss as visual identity for a personal docs product.

### Atlas Batch 01 — provisional only

- **Linear:** adapt sparse explanation around inspectable product proof; reject its dark brand shell and “Linear-like” shorthand.
- **Teenage Engineering:** keep the principle that project-owned assets may dominate quiet chrome; no equivalent assets currently exist, so do not imitate its expression.
- **Pentagram:** adapt quiet host UI for heterogeneous work; reject its portfolio/carousel composition for this product.
- **Little by Little:** retain evidence that Thai hierarchy and a product object can shape responsive composition; reject clay/mascot/material transfer.
- **Fit:** useful parts only. The batch is not saturated and cannot select the final Docs visual language.

### Owner-approved Mac product profile

- **Keep:** precise/calm character, attached controls, inspectable proof, quiet surface tiers, compact working density, purposeful motion.
- **Reject:** fake native chrome, automatic glass, oversized app-icon hero, generic simulated desktop, or platform mimicry.
- **Fit:** reversible prior until Atlas calibration or stronger brand evidence replaces it.

## Visual and interaction system

This section defines relationships for the first pass, not final package tokens.

### Typography roles

- Landing proposition: confident role contrast and deliberate wrapping, not maximum size.
- Docs prose: comfortable sustained reading with clear heading/caption/code relationships.
- Interface/navigation: compact and direct.
- Technical evidence: monospace only where it denotes code, tokens, paths, values, or measurements.
- Keep self-hosted assets initially; do not add a font before rendered evidence proves a missing role.

### Color and surfaces

- App-owned surface hierarchy may differ from the package default theme.
- Use a near-black base, restrained structural tiers, hairline neutral rails, and the existing blue primary family as the controlled accent.
- Semantic status colors remain truthful and should not become decorative section accents.
- Separate presentation canvas, documentation workspace, code/evidence, and transient overlays through ownership—not repeated rounded cards.

### Density and rhythm

- Landing: fewer, stronger chapters with proof close to the claim.
- Docs: compact navigation and metadata paired with calm article reading rhythm.
- Lab: denser evidence where comparison requires it.
- Practical targets and keyboard focus remain non-negotiable even when controls look compact.

### Motion

- First-pass motion role: explain one source → resolved → rendered consequence and clarify navigation/context transitions.
- No scroll spectacle, ambient gradients, parallax, routine hover scaling, or spring choreography.
- Proposition, proof, and actions remain understandable before animation and under reduced motion.

### Responsive behavior

- Preserve proof role, not desktop geometry.
- Landing proof becomes a focused sequence on mobile.
- Docs navigation collapses without losing article position or search access.
- Code, token values, long headings, and technical paths must not create page overflow at 320px.

## App ownership and later extraction

### First-pass ownership

- Site shell and local presentation primitives stay under `apps/docs/app/components/site/` or an equivalently focused app-owned directory.
- App-level visual variables and layout rules stay under `apps/docs`; they are not added to `@mahirocoko/theme` by default.
- `@mahirocoko/ui` may be rendered inside truthful examples and Lab routes, but the Docs shell does not need to use it.
- Fumadocs Core continues to supply content/tree/search capability without Fumadocs UI trade dress.

### Extraction gate

After the accepted Docs App runs with real content, review repeated code by job:

1. Does the pattern appear in at least two genuinely reusable owners?
2. Is its behavior package-worthy, or is it Docs-specific composition?
3. Does extracting it preserve project variation rather than impose the Docs brand?
4. Does it have complete states, accessibility behavior, and a named consumer?

Only then move behavior or roles into `packages/ui`, `packages/theme`, or `recipes/`.

## Asset requirements

- **Wordmark:** use the existing text identity for the first pass; do not invent a permanent logo.
- **Product proof:** generate from current source/runtime—real component states, token values, and architecture relationships. Do not use generated fake UI.
- **Illustration/brand media:** none required for the first implementation brief. If Atlas calibration identifies a material asset role, route it through `asset-designer` before production.
- **Icons:** use existing local icons where adequate; a new icon dependency needs a separate evidence-backed decision.

## Implementation sequence

### Phase A — shell and content ownership

- establish one root-owned dark header/footer and app-style boundary across every route;
- update stale foundation-lab copy and primary navigation;
- implement the revised proposition → executable system sheet → system directory → restrained handoff sequence;
- keep proof route functionality intact.

### Phase B — first whole-composition render

- implement first-pass typography, surface hierarchy, proof relationship, and responsive ordering across the entire landing;
- capture whole page plus section anchors before polishing isolated controls;
- stop for Mahiro foreground composition review.

### Phase C — documentation workspace

- recompose `/docs` around article/navigation/search ownership;
- test real long content, code, decisions, and mobile navigation;
- connect claims back to exact source/evidence routes.

### Phase D — Lab organization

- add a clear evidence index if useful;
- demote rejected visual routes from primary navigation;
- preserve direct URLs and test contracts.

### Phase E — extraction audit

- inspect repeated app-owned patterns only after foreground acceptance;
- propose package/recipe extraction separately; do not auto-promote.

## Pre-code decision ledger

| Evidence | Decision | Rejected alternative | Status |
| --- | --- | --- | --- |
| Current package was designed without a mature product host | Build Docs App first and extract later | Continue expanding the system in isolation | Approved |
| Presentation and docs share runtime/content | Use one Docs App with `/` front door | Create a separate landing app immediately | Approved |
| Current proof routes are valuable but visually provisional | Preserve them as Lab evidence | Let proof routes define the product identity | Approved |
| Dogfooding would make the package choose the site before real use | Allow app-owned UI | Require every shell element to use `@mahirocoko/ui` | Approved |
| Atlas is concurrently owned and not saturated | Reserve visual-language integration points | Treat Batch 01 as final style doctrine | Approved boundary |
| Personal project direction is thin | Use owner profile only as reversible prior | Copy macOS/Apple visual shorthand | Recommended |

## Verification contract

### Required viewports

- `1440×900` primary desktop composition;
- `1280×800` common laptop fit;
- `390×844` mobile composition;
- `320×800` minimum width/overflow gate.

### Required states and evidence

- Landing: first viewport, complete page, proof section, final action, failed/disabled media fallback if media is introduced.
- Docs: index, long article, code-heavy article, active navigation, search open/results/empty, mobile navigation open/closed.
- Global: keyboard traversal, visible focus, reduced motion, text zoom/content stress, no horizontal overflow, useful landmarks/headings, truthful links.
- Lab: existing interaction and browser tests remain green.
- Visual: whole-composition screenshot before local polish; section-anchor captures; desktop/mobile matched-content review; brand-fit check without relying only on the name.
- Product truth: every landing claim reconciled against the matrix above after copy polish.

Passing `pnpm check` is necessary but not a visual acceptance result. Mahiro's foreground whole-composition judgment remains authoritative.

## Open question / blocker

The composition and ownership direction are ready. Final material language, signature assets, and expressive intensity remain intentionally reversible until the visual-language Atlas reaches a useful review point and Mahiro records foreground taste calibration. This does not block Phase A structure/content work, but it does block calling the first visual pass the final brand direction.
