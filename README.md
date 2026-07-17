# mahirocoko-ui

Private decision prototype for Mahiro's React web design system.

This repository is building a private component and theme system for Mahiro's React web projects. Its frozen bake-off selected Base UI behind an owned API, theme contract, React Router form flow, and browser-quality gates.

## Intended shape

- `@mahirocoko/theme` — typed theme schema, algorithms, runtime application, and export
- `@mahirocoko/ui` — the selected Base UI-backed component package with compiled CSS
- `recipes/` — app-owned Tailwind CSS 4 compositions that consume package components
- `apps/docs` — React Router Framework + Fumadocs Core/MDX documentation and evidence

No package or recipe is ready for publication yet.

`packages/ui/src` is organized by component domain (`button/`, `text-field/`, `select/`, `dialog/`). Each domain keeps a named implementation such as `button.tsx`, exposes it through `index.ts`, and owns generic folder-local `constants.ts`, `types.ts`, `variants.ts`, `theme.ts`, `classes.ts`, and `styles.css` as needed. Runtime constants remain separate from declarations, object contracts use `I`-prefixed interfaces, and Button's public variant unions derive from CVA `VariantProps`. Structural glyphs import the pinned Lucide defaults directly; the package does not maintain custom SVG icon components, a generic Icon wrapper, or a public icon API. Only proven cross-component infrastructure lives under `shared/`, `field/`, or `theme/`; root `index.ts` and `styles.css` remain package aggregators.

## Foundation result

The equal-contract bake-off selected Base UI 1.6.0. See [`docs/decisions/001-foundation-bakeoff.md`](docs/decisions/001-foundation-bakeoff.md).

## Visual gate

Mahiro rejected the first A/B/C visual round because its component anatomy, typography, and state polish were below the Intent UI/Fumadocs minimum bar. The replacement `/specimen` component and brighter semantic-color foundation are now foreground-accepted for the next bounded slice; a new Settings/Theme Editor/Docs composition remains a separate decision.

Reference provenance and the measurable gate are documented in [`docs/references/intentui-fumadocs-quality-bar.md`](docs/references/intentui-fumadocs-quality-bar.md). Visual direction remains intentionally undecided until Mahiro accepts the component system.

The bounded color extension separates Button meaning from emphasis and now treats detailed light/dark semantic maps as authored source. Seeds generate fallback values only for missing roles; diagnostics report contrast failures without silently rewriting selected colors. Theme Editor exposes both mode palettes plus explicit fallback regeneration. See [`docs/decisions/002-color-system-and-button-matrix.md`](docs/decisions/002-color-system-and-button-matrix.md) and [`docs/verification/color-button-matrix.md`](docs/verification/color-button-matrix.md).

Finite Button presentation axes are implemented as owner-local CVA variants backed by Tailwind CSS 4, and the public color/variant/size unions derive from CVA `VariantProps`. Package components compose caller classes through `cn` (`clsx` + `tailwind-merge`), while stable `.mk-*` slots and normalized `data-*` state hooks remain explicit package contracts. Component geometry, token fan-out, interaction states, portal geometry, motion, and capability rules now live primarily in owner-local Tailwind variants; compiled CSS retains global token aliases and the spinner keyframe. Consumers receive compiled CSS and do not need to scan package source.

## Current product direction

Mahiro approved a docs-first path: build `apps/docs` into a coherent app-owned product before expanding the package further. `/` will become the Docs App front door, `/docs` its sustained working surface, and the current specimen/editor/settings routes remain Lab evidence. The shell and landing do not need to dogfood `@mahirocoko/ui`; repeated patterns may be extracted only after real reuse pressure appears.

The shared header now owns a persisted Light/Dark switch for the Docs App shell. Theme Editor previews, Component Specimen mode, and archived visual candidates remain scoped evidence surfaces, so changing the app mode never rewrites or visually contaminates the theme being inspected.

The implementation brief is [`docs/docs-app-v1-brief.md`](docs/docs-app-v1-brief.md). The separately owned visual-language Atlas remains a pilot input rather than a final style selection or automatic package rule.
