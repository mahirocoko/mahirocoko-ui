# mahirocoko-ui

Private decision prototype for Mahiro's React web design system.

This repository is building a private component and theme system for Mahiro's React web projects. Its frozen bake-off selected Base UI behind an owned API, theme contract, React Router form flow, and browser-quality gates.

## Intended shape

- `@mahirocoko/theme` — typed theme schema, algorithms, runtime application, and export
- `@mahirocoko/ui` — the selected Base UI-backed component package with compiled CSS
- `recipes/` — app-owned Tailwind CSS 4 compositions that consume package components
- `apps/docs` — React Router Framework + Fumadocs Core/MDX documentation and evidence

No package or recipe is ready for publication yet.

`packages/ui/src` is organized by component domain (`button/`, `text-field/`, `select/`, `dialog/`, `tabs/`, `collapsible/`). Each domain keeps a named implementation such as `button.tsx`, exposes it through `index.ts`, and owns generic folder-local `constants.ts`, `types.ts`, `variants.ts`, `theme.ts`, `classes.ts`, and `styles.css` as needed. Runtime constants remain separate from declarations, object contracts use `I`-prefixed interfaces, and Button's public variant unions derive from CVA `VariantProps`. Structural glyphs import the pinned Lucide defaults directly; the package does not maintain custom SVG icon components, a generic Icon wrapper, or a public icon API. Only proven cross-component infrastructure lives under `shared/`, `field/`, or `theme/`; root `index.ts` and `styles.css` remain package aggregators.

## Foundation result

The equal-contract bake-off selected Base UI 1.6.0. See [`docs/decisions/001-foundation-bakeoff.md`](docs/decisions/001-foundation-bakeoff.md).

## Visual gate

Mahiro rejected the first A/B/C visual round because its component anatomy, typography, and state polish were below the Intent UI/Fumadocs minimum bar. The former `/specimen` established the accepted bounded component/color evidence and is now retired; its useful live gates move into the component catalog and documentation rather than remaining a separate product surface.

Reference provenance and the measurable gate are documented in [`docs/references/intentui-fumadocs-quality-bar.md`](docs/references/intentui-fumadocs-quality-bar.md). Visual direction remains intentionally undecided until Mahiro accepts the component system.

The bounded color extension separates Button meaning from emphasis and now treats detailed light/dark semantic maps as authored source. Seeds generate fallback values only for missing roles; diagnostics report contrast failures without silently rewriting selected colors. Theme Editor exposes both mode palettes plus explicit fallback regeneration. See [`docs/decisions/002-color-system-and-button-matrix.md`](docs/decisions/002-color-system-and-button-matrix.md) and [`docs/verification/color-button-matrix.md`](docs/verification/color-button-matrix.md).

Finite Button presentation axes are implemented as owner-local CVA variants backed by Tailwind CSS 4, and the public color/variant/size unions derive from CVA `VariantProps`. Package components compose caller classes through `cn` (`clsx` + `tailwind-merge`), while stable `.mk-*` slots and normalized `data-*` state hooks remain explicit package contracts. Component geometry, token fan-out, interaction states, portal geometry, motion, and capability rules now live primarily in owner-local Tailwind variants; compiled CSS retains global token aliases and the spinner keyframe. Consumers receive compiled CSS and do not need to scan package source.

## Current product direction

Mahiro approved a Docs-led product that also grows the package when the app proves a generic behavior gap. `/` is the Docs App front door, `/components` browses the six real package contracts, and `/docs` plus `/docs/components/*` form the sustained documentation surface. Header, Home, Docs, Components, and footer share one app-owned rail. The Docs workspace studies the checked-out Fumadocs Base UI source directly; package-owned Tabs and Collapsible replace app-local behavior while routing, page-tree data, search protocol, TOC composition, and brand remain app-owned. `/theme-editor` remains a workbench; the former Specimen, Contract Lab, Workspace Settings route, and Workspace Settings recipe are retired.

The shared header now owns a persisted Light/Dark switch for the Docs App shell. Theme Editor previews, Component Specimen mode, and archived visual candidates remain scoped evidence surfaces, so changing the app mode never rewrites or visually contaminates the theme being inspected.

The implementation brief is [`docs/docs-app-v1-brief.md`](docs/docs-app-v1-brief.md). The separately owned visual-language Atlas remains a pilot input rather than a final style selection or automatic package rule.
