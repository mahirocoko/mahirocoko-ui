# Color and Button matrix verification

Date: 2026-07-15; explicit mode-color correction 2026-07-16
Status: original color gate accepted; explicit per-mode implementation awaits foreground review

## Scope

- vivid but themeable default seeds for primary, neutral, success, info, warning, and danger
- complete authored light/dark usage roles for base, hover, active, on-color, subtle default/hover/active, on-subtle, border, surface text, and focus
- seed-derived fallback only for missing values or an explicit regenerate action
- visible non-mutating diagnostics for every authored semantic value
- Button `color` axis: `neutral | primary | danger`
- Button `variant` axis: `solid | outlined | filled | text`
- default `neutral + outlined`; explicit primary emphasis
- all 12 supported cells, sizes, pending, disabled, focus, light/dark, and 320px layout
- six-family palette specimen plus grouped detailed mode-color authoring and eight Primary/five Neutral fallback families

Decision and reference provenance: `docs/decisions/002-color-system-and-button-matrix.md`.

## Rendered evidence

Ignored local artifacts are under `.agent-state/artifacts/color-matrix/`:

- `button-desktop.png`
- `button-dark.png`
- `button-mobile.png`
- `button-narrow.png`
- `bright-text-button-desktop.png`
- `palette-desktop.png`
- `palette-dark.png`
- `palette-mobile.png`
- `specimen-desktop.png`
- `specimen-mobile.png`
- `specimen-narrow.png`
- `theme-editor-desktop.png`
- `theme-editor-mobile.png`

## Automated evidence

- theme: 19 tests
  - complete/distinct state roles in light and dark
  - all generated fallback usage pairs pass their declared contrast thresholds
  - nine representative custom hue seeds pass every generated role in both modes
  - authored per-mode values override generated values token by token and survive CSS/TypeScript projection unchanged
  - explicit inaccessible semantic values remain visible findings rather than being rewritten
  - eligible vivid light seeds preserve their authored solids while surface and on-subtle text resolve independently
- UI: 29 tests
  - all 12 supported Button cells produce normalized color/variant classes and data hooks
  - public declarations remain Base UI-free
  - pending focus and native form behavior remain intact
  - both default mode maps author every semantic token explicitly, preserve selected solids across modes, and report zero findings
  - scoped theme roots rebind UI aliases so invalid previews cannot recolor the editor shell
  - Dialog portals remain inside the nearest scoped theme root for closed, default-open, and controlled-open lifecycles without creating duplicate document landmarks
  - Button's CVA variants preserve the color × variant matrix, derive their public axis unions through `VariantProps`, and let `cn` give caller Tailwind utilities deterministic last-wins conflict resolution
- browser: 122 passed + 4 intentional forced-colors skips
  - Chromium, Firefox, and WebKit desktop/mobile
  - matrix coverage, distinct state variables, axe, dark mode, reduced motion, forced colors where supported, 320px overflow, overlays, SSR, hydration, and forms
  - every curated fallback family remains interactive and reports zero contrast findings
  - light/dark authored values remain independent, exact, and exportable even when diagnostics fail
  - the shared header switch is keyboard-operable, persisted across navigation/reload, 44px on mobile, and independent from scoped proof themes

The canonical default theme currently produces 55 semantic diagnostics with zero failures in light and dark. The explicit palettes have a 3.43:1 minimum in light and 3.77:1 in dark, both from the declared 3:1 strong-border pair; all normal content pairs meet their 4.5:1 gate. Curated seed fallback generation remains zero-finding across the tested Primary/Neutral families.

The first independent UI review rejected whole-control pending opacity because compositing invalidated the verified foreground/background pair. Pending opacity was removed; spinner, cursor, `aria-busy`, and preserved focus now carry the state. The same correction pass also wired Button height and padding component tokens into rendered CSS with touch-size floors. The independent re-review returned **pass with no blockers or required polish**.

Mahiro's next foreground correction reduced the visual weight of outlined borders while retaining the 3:1 gate (canonical light-mode Button border ratios now range from 3.30 to 4.02). Filled Button borders now exactly match their background in default, hover, and active states; the browser specimen asserts the default and hover equality directly.

Mahiro then accepted the brighter Intent UI / Ant Design-adjacent posture. A later correction rejected automatic dark-mode color shifting as a default authoring behavior. The canonical default now stores complete light/dark maps; selected solid colors stay identical across modes and equal the chosen seeds, while each mode separately authors surfaces, content, subtle states, borders, and focus. Theme Editor exposes all groups and makes fallback generation explicit. Diagnostics never mutate authored values.

## Boundary

This gate does not add Ant preset hues, `dashed`, or a visual-only `link` Button. Curated family selection is an authoring aid, not a public Button hue matrix. A new Settings/Theme Editor/Docs composition remains a separate whole-surface decision.
