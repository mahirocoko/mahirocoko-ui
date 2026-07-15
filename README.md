# mahirocoko-ui

Private decision prototype for Mahiro's React web design system.

This repository is building a private component and theme system for Mahiro's React web projects. Its frozen bake-off selected Base UI behind an owned API, theme contract, React Router form flow, and browser-quality gates.

## Intended shape

- `@mahirocoko/theme` — typed theme schema, algorithms, runtime application, and export
- `@mahirocoko/ui` — the selected Base UI-backed component package with compiled CSS
- `recipes/` — app-owned Tailwind CSS 4 compositions that consume package components
- `apps/docs` — React Router Framework + Fumadocs Core/MDX documentation and evidence

No package or recipe is ready for publication yet.

## Foundation result

The equal-contract bake-off selected Base UI 1.6.0. See [`docs/decisions/001-foundation-bakeoff.md`](docs/decisions/001-foundation-bakeoff.md).

## Visual gate

Mahiro rejected the first A/B/C visual round because its component anatomy, typography, and state polish were below the Intent UI/Fumadocs minimum bar. The replacement `/specimen` component and brighter semantic-color foundation are now foreground-accepted for the next bounded slice; a new Settings/Theme Editor/Docs composition remains a separate decision.

Reference provenance and the measurable gate are documented in [`docs/references/intentui-fumadocs-quality-bar.md`](docs/references/intentui-fumadocs-quality-bar.md). Visual direction remains intentionally undecided until Mahiro accepts the component system.

The bounded color extension separates Button meaning from emphasis, preserves eligible seed brightness, derives paired solid/subtle/text roles, and gives Theme Editor curated Primary/Neutral families plus Advanced Hex. See [`docs/decisions/002-color-system-and-button-matrix.md`](docs/decisions/002-color-system-and-button-matrix.md) and [`docs/verification/color-button-matrix.md`](docs/verification/color-button-matrix.md).
