# mahirocoko-ui agent guidance

## Current status

This repository is a private design-system prototype. Base UI 1.6.0 won the frozen foundation bake-off and the component/color proof passed its bounded gate. The active product direction is now **Docs App plus evidence-driven package growth**; publication readiness remains undecided.

## Product contract

- Build for Mahiro's personal React web projects.
- Baseline: Vite + React Router Framework, file routing, and future SSR.
- Reusable behavior ships through versioned packages; app-owned compositions remain source recipes.
- Quality, accessibility, and consistent behavior outrank catalog breadth.
- The visual core is neutral and themeable rather than one forced house style.

## Architecture boundaries

- Use Fumadocs Core/MDX and its documentation information architecture, not Fumadocs UI, during the bake-off.
- `@mahirocoko/theme` owns the framework-agnostic Seed → private role ramps → Semantic compiler, algorithms, schema, and serializers. React runtime support belongs on an explicit subpath.
- UI components own their Component token metadata/defaults.
- `packages/ui/src` is domain-first: each component folder owns its implementation, public types, constants, variants/classes, optional CSS, and component-theme definition where applicable. Keep the named implementation (`button/button.tsx`) for useful search/stack traces, expose it through `button/index.ts`, and let the folder namespace generic support files (`constants.ts`, `types.ts`, `variants.ts`, `theme.ts`, `classes.ts`, `styles.css`) without repeating `button-`. Structural glyphs use direct imports from the pinned `lucide-react` dependency; do not add custom domain `icons.tsx`, a generic Icon wrapper/provider, or a public icon API without new evidence. Root files are package entry/compiled-style entry only; cross-component code belongs under `shared/`, the shared Field control substrate under `field/`, and package theme defaults under `theme/`. Do not restore flat `button.tsx`/`contracts.ts`/`recipes.ts` god files or use `index.tsx` as every component implementation.
- Tailwind CSS 4 is an internal UI build tool; the final package must ship compiled CSS.
- Keep reusable runtime lists in `constants.ts`, stable object contracts as `I`-prefixed interfaces in `types.ts`, and unions/utility shapes as unprefixed `type` aliases. When a public component axis is owned by CVA, derive its union and props surface from `VariantProps` instead of duplicating string unions by hand.
- Finite component presentation axes and stateful Tailwind composition belong in owner-local `variants.ts`. Internal class composition uses `cn` (`clsx` + `tailwind-merge`) so caller utilities resolve deterministically; keep stable `.mk-*` root/slot hooks and normalized `data-*` state attributes. Prefer Tailwind classes plus arbitrary/data/media variants while they remain readable; reserve compiled owner CSS for global token bindings, keyframes, or selectors that become materially less clear in class strings.
- Recipes may assume Tailwind CSS 4 and must import package components instead of forking primitives.

## Selected foundation

- Base UI is the hidden primitive foundation for Button, TextField, Select, and Dialog. Preserve the owned public API and keep Base UI types, compound anatomy, `render`, and event details private.
- The accepted decision evidence lives in `docs/decisions/001-foundation-bakeoff.md`.
- Do not expose upstream props/types, polymorphic `asChild`, or compound primitive anatomy in v0.
- Do not restore a runtime foundation switch or the deleted React Aria lane without reopening the decision with new evidence.
- Visual candidates compare styling and composition on top of the selected foundation; they must not fork behavior.
- A visual candidate is not eligible until the underlying components and typography reach at least the quality bar demonstrated by current Intent UI and Fumadocs examples. Prove Button, TextField, Select, Dialog, type scale, focus, disabled, pending, error, and overlay anatomy in a component specimen before comparing whole surfaces.
- The audited reference evidence and measurable gate live in `docs/references/intentui-fumadocs-quality-bar.md`.
- The Ant Design, Intent UI Themes, and RENSEISpace color decision lives in `docs/decisions/002-color-system-and-button-matrix.md`.
- Adapt reference anatomy through the owned API and theme contract. Do not copy reference trade dress, raw props, framework structure, or one product's fixed palette.
- Whole-surface layout variety cannot compensate for weak component anatomy, font use, spacing, or state polish.

## Docs App V1 direction

- `docs/docs-app-v1-brief.md` is the active frontend-design brief.
- Mahiro rejected the first Phase A `/` composition after automated and independent review gates passed. `docs/references/docs-app-layout-reference-audit.md` is the active layout correction from live Shadcn, Fumadocs, and Intent UI inspection. Do not locally polish or restore the rejected multi-chapter composition; rebuild around one dominant executable Theme → UI → Recipe system sheet, a compact system directory, and a restrained handoff.
- Mahiro also rejected the subsequent light candidate and explicitly selected dark-first Intent UI-informed rails/density, restrained Mac-product polish, Manrope + Noto Sans Thai application typography, and one root-owned header/footer across all routes. Preserve that shared-shell requirement; route-local headers are subordinate context only. This direction is still pending foreground acceptance.
- The 2026-07-17 point-by-point correction removes JetBrains Mono from Docs App runtime/source: keep Manrope + Noto Sans Thai for product copy and dependency-free system mono only for code/metadata. Header actions are truthful Search/GitHub/Theme controls plus the locale switch; do not restore the `Private / React 19` text. The active product is Thai-default with unprefixed canonical source/routes and `/en` English parity across Header/Footer, Home, Components, Search, Sidebar, TOC, and Docs articles.
- Overhaul `apps/docs` as one app-owned product: `/` is its front door and `/docs` is its working documentation surface. Do not create a separate landing app without new deployment/product evidence.
- The Docs shell, landing composition, navigation, local controls, and visual expression do not need to use `@mahirocoko/ui`. Render package components only where they are truthful examples or Lab evidence.
- Mahiro's 2026-07-17 source-first correction explicitly reopens bounded package expansion where the Docs app is already reimplementing generic behavior. Promote owned data-contract `Tabs` and `Collapsible` components into `@mahirocoko/ui`, with package tests/declarations and real reference pages, before using them in Docs. This supersedes the earlier blanket package freeze but does not authorize speculative Command, ScrollArea, Separator, or generic Tree APIs without equivalent evidence.
- The 2026-07-17 product correction retires `/specimen`, `/contract-lab`, `/workspace/settings`, and the Workspace Settings recipe. Their useful rendered behavior gates move into `/components` and `/docs/components/*`; historical decision/evidence documents may describe the retired surfaces but must not link to them as live routes. Keep `/theme-editor` and `/visual/*` as bounded workbench/archive surfaces.
- For Docs navigation/page work, inspect the existing clean Fumadocs checkout at `/Users/mahiro/ghq/github.com/fuma-nama/fumadocs` (`dev` / `98a899ae4b751c2243bd1c41d4962cf8744eedd4`) before implementing. Adapt its real Base UI `DocsLayout`, sidebar/page-tree, search, `DocsPage`, TOC SVG/thumb, compact TOC, breadcrumb, footer, Tabs, and Collapsible source boundaries through mahirocoko/ui contracts; do not approximate them from screenshots when source exists. Keep mahirocoko/ui's own brand/tokens and do not copy Fumadocs yellow, logo, framework switcher, sponsor card, or trade dress.
- `/components` is the truthful catalog for the six current package contracts. Catalog demo frames stay plain rather than using a distracting grid image; card metadata uses readable category/feature badges. Each entry links to `/docs/components/<slug>`, where hand-authored MDX owns Preview/Code examples, private workspace usage, exact public API, states, accessibility, and theme notes. Never copy Intent UI or Ant Design trade dress, claim a fake component count, or show public install commands while the package remains private and unpublished.
- Docs sidebar IA is a narrower flat category list (`Getting started`, `Actions`, `Forms`, `Overlays`, `Navigation`, `Disclosure`, `Evidence`), not a nested Components folder and not the old Foundation group. Keep the redundant Documentation/package cards out of the sidebar; global search belongs in the root header. Component articles use meaningful H2/H3 grouping so the measured Fumadocs-derived TOC can render its real curved depth path and offset-path thumb.
- Header, footer, Home, Docs, and Components must share one canonical `site-rail` width and horizontal boundary. Docs side navigation, article workspace, and TOC live inside that rail rather than spanning the viewport independently.
- Keep Fumadocs Core/MDX for content/search/IA capability, not Fumadocs UI trade dress.
- Another active conversation owns the untracked `docs/references/visual-language-atlas/`. Do not edit, delete, stage, or commit it from this lane. Its reviewed output may inform the Docs App; it does not automatically become package doctrine.

## Initial API rules

- Native boolean names: `disabled`, `required`, `readOnly`.
- Controlled/uncontrolled pairs: `value/defaultValue/onValueChange` and `open/defaultOpen/onOpenChange`.
- Button separates semantic `color` (`neutral`, `primary`, `danger`) from emphasis `variant` (`solid`, `outlined`, `filled`, `text`). Default is `neutral + outlined`; primary actions are explicit.
- Button uses `onClick`; value/open components use `onValueChange`/`onOpenChange`.
- Select v0 uses string options.
- Validation is externally owned through `invalid` and `errorMessage`.
- Core ships Dialog; destructive confirmation is a recipe.

## Theme rules

- Typed JSON overrides are canonical; TypeScript and CSS are deterministic projections.
- Detailed `overrides.semantic.light` and `.dark` maps are the authoritative mode-color layer. Authored values must compile/export unchanged even when contrast fails; diagnostics report only. Seeds derive fallback values for missing roles or explicit editor regeneration and must never silently replace authored mode colors. Do not expose copied numbered palettes as the consumer contract.
- Density derives from base control height with comfortable/compact presets.
- Theme Editor exposes grouped detailed colors for both modes, authored/fallback source, explicit fallback actions, curated fallback Primary/Neutral families, seed hex, font/base geometry, and Button/Field tokens. Do not expand family count or turn it into a public Button hue matrix without a named use case and the full role gate.
- Missing semantic values derive from Global seeds; authored semantic values do not.
- UI alias variables must bind both `:root` and explicit `[data-mahiro-theme]` roots. Theme Editor applies candidate values only inside its preview root so inaccessible user colors cannot hide the authoring controls.
- Shared header Light/Dark mode is app-owned, keyboard accessible, persisted under `mahirocoko.ui.mode`, and bootstrapped before paint. Component Specimen and archived candidate themes stay scoped; Dialog portals remain inside the nearest explicit theme root so overlay appearance follows the owning proof surface rather than the app shell.
- Contrast failures must be visible; never silently emit inaccessible themes.

## Workflow

- Use pnpm only and exact dependency versions.
- Preserve `.agent-state` learning evidence.
- Do not commit, push, publish, or tag unless Mahiro explicitly asks.
- Run the narrowest useful check during iteration and the full root gate before handoff.
