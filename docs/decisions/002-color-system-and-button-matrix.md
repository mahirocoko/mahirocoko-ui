# 002 — Color system and Button matrix

Date: 2026-07-15; explicit mode-color correction 2026-07-16
Status: implemented; Mahiro foreground review pending

## Decision

Color resolves through one owned pipeline:

```text
Authored light semantic roles ─┐
Authored dark semantic roles  ─┼→ selected mode → component presentation
Seed-derived missing fallback ┘
                              → read-only contrast diagnostics
```

Canonical seeds remain `primary`, `neutral`, `success`, `info`, `warning`, and `danger`, but they are fallback-generation input rather than silent authority over authored colors. `overrides.semantic.light` and `overrides.semantic.dark` are the canonical per-mode authoring layer. An authored token always wins unchanged; only a missing token is generated from the seed. This keeps schema v1 and existing seed-only themes compatible.

Each mode authors named usage roles rather than copied numeric palette steps:

- base, hover, active, and on-color
- subtle, subtle-hover, subtle-active, and paired on-subtle content
- border
- text

Neutral ownership also includes background, surface, elevated surface, muted surface, text, muted/disabled text, and subtle/default/strong borders.

Button separates meaning from emphasis:

```ts
color: 'neutral' | 'primary' | 'danger'
variant: 'solid' | 'outlined' | 'filled' | 'text'
```

The default is `neutral + outlined`; product-primary actions must be explicit. `success`, `info`, and `warning` remain semantic status roles for future status-bearing components until a real action use case proves they belong on Button.

## Reference evidence

### Ant Design

- Official color specification and Button documentation inspected at Ant Design 6.5.1.
- Current source references:
  - `ant-design/ant-design` `534e5b2`
  - `ant-design/ant-design-colors` `89b4a5b`
- Keep: system-level palette versus product-level usage roles, deterministic derivation, independent Button color and variant axes, restrained information-led color use.
- Adapt: use the repo's OKLCH compiler and semantic role names rather than Ant's HSV constants, numbered public scales, palette names, or trade dress.
- Reject for v0: the full preset-hue Cartesian product, `link` as button styling, and unproven `dashed` hierarchy.

Official preset status is not an accessibility guarantee. Several Ant step-six solid colors do not reach 4.5:1 with white text.

### Intent UI

- Live theme editor inspected at `https://design.intentui.com/themes`.
- Source inspected at Intent UI `3.x` commit `2999ddaa7bd174f9a0a60b9d6ca28aef3fa9a6d3`.
- Keep: curated Gray/Primary/Accent/Success/Info/Warning/Danger controls, light/dark whole-component preview, subtle foreground/background pairs, and local component state variables.
- Adapt: fallback-family selectors write canonical owned seed hex and retain direct fallback-seed editing rather than importing Intent presets or React Aria anatomy.
- Reject: its mixed single `intent` Button axis and flat token ownership as the target architecture.

### RENSEISpace-FE

- Local production reference inspected at `/Users/mahiro/Git/work/rensei-x/RENSEISpace-FE`, commit `1425dccdcfe4bca6505806075e3cfede6afd9508`.
- Keep: authored primitive palettes → usage roles for text/surface/stroke/icon → separate light/dark mappings → runtime CSS variables.
- Real call sites prove the Button need: destructive outlined actions currently combine `variant="outline"` with manual negative text classes because color and emphasis are conflated.
- Reject: duplicated generated artifacts, raw palette leakage, ambiguous `ci/critical/negative` naming, and values without automated contrast gates.

Measured examples reinforce the last point: white on the current RENSEI brand blue is about 3.72:1, white on its negative solid about 4.37:1, and critical text on white about 1.87:1.

## Compatibility mapping

The pre-decision spike variants map as follows:

| Previous | Current |
| --- | --- |
| `primary` | `primary + solid` |
| `secondary` | `neutral + outlined` |
| `quiet` | `neutral + text` |
| `danger` | `danger + solid` |

The repo has not shipped, so the old mixed axis is removed rather than retained as permanent compatibility sugar.

## Explicit mode-color correction

Mahiro rejected automatic dark-mode color correction as a default authoring behavior. A user-selected Primary, Danger, Success, Info, Warning, or Neutral solid must not silently shift hue/lightness merely because the active mode changes or a contrast target is missed.

The default theme therefore carries complete light and dark semantic maps. Its selected solid colors remain identical across modes and equal their authored seeds; surfaces, content, subtle states, borders, and focus roles remain independently authored for each mode. Products may intentionally choose different solids per mode by editing those values directly.

Seed derivation remains available for old/partial documents and as an explicit Theme Editor action. Changing a seed never regenerates an authored mode automatically. Contrast diagnostics inspect the resolved result, report failures, and never mutate source, runtime values, CSS, JSON, or TypeScript export.

## Accessibility gate

For every generated role in light and dark:

- normal foreground/background pairs: 4.5:1
- essential Button borders and focus boundaries: 3:1
- default, hover, and active solid pairs use one verified on-color
- color never carries destructive/status meaning alone
- Button matrix remains operable in forced colors and at 320px

Seed-derived fallback generation may still solve its own generated combinations so legacy/partial themes start from a usable palette. That correction never crosses into authored per-mode values. Surface text and on-subtle content remain separate roles, so outlined/text treatments can be authored independently from Filled surfaces.

Mahiro's accepted foreground correction uses an Intent UI / Ant Design-adjacent brightness posture without copying either system's palette or component trade dress. The canonical light palette now keeps vivid Primary and Danger solids, increases Success and Info chroma, and allows Warning to use dark content on a bright amber surface.

## Theme Editor adoption

Theme Editor exposes all semantic colors grouped by Canvas/Text/Border, Neutral, Primary, Danger, Success, Info, Warning, and Focus for the selected mode. Every control identifies whether its value is authored or fallback. Users may clear one group/mode to fallback or explicitly replace one mode from current seeds; neither action happens silently.

The candidate theme is scoped to the preview root, never the editor shell, so an intentionally inaccessible palette cannot hide the controls needed to repair it. Bulk clear/replace actions state the affected count and provide one-step Undo. Passing diagnostics remain available behind a compact disclosure while failures stay visible.

The Docs App's persisted header switch controls the app shell only. Component Specimen and archived visual candidates retain independent scoped modes; Dialog portals mount in the nearest explicit theme root so overlays preserve the proof surface's authored colors.

The eight Primary and five Neutral family selectors now edit fallback seeds only. `Fallback seed hex` retains direct control over all six seeds. Every generated fallback combination must produce zero diagnostics before the option remains in the picker, while authored values may intentionally remain as visible findings until the user corrects them.

## Deferred adoption triggers

- Add `dashed` only when a real repeated add/upload action proves it communicates useful hierarchy.
- Add preset hue colors only when real product/data/merchandising actions require them and each supported cell receives the same state/contrast gate.
- Add link styling through an owned semantic Link component or a deliberate anchor-capable contract, not a visual-only Button variant.
- Add or remove a curated family only with a named visual need and the full generated-role gate; family count is not a completeness metric.
