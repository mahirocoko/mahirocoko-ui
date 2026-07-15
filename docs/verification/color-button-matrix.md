# Color and Button matrix verification

Date: 2026-07-15  
Status: foreground color gate accepted; Theme Editor family slice passed

## Scope

- vivid but themeable default seeds for primary, neutral, success, info, warning, and danger
- deterministic light/dark usage roles for base, hover, active, on-color, subtle default/hover/active, on-subtle, border, and surface text
- contrast-solving for generated solid states plus visible diagnostics for explicit semantic overrides
- Button `color` axis: `neutral | primary | danger`
- Button `variant` axis: `solid | outlined | filled | text`
- default `neutral + outlined`; explicit primary emphasis
- all 12 supported cells, sizes, pending, disabled, focus, light/dark, and 320px layout
- six-family palette specimen plus eight Primary and five Neutral authoring families with Advanced Hex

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

- theme: 17 tests
  - complete/distinct state roles in light and dark
  - all generated canonical usage pairs pass their declared contrast thresholds
  - nine representative custom hue seeds pass every generated role in both modes
  - explicit inaccessible semantic overrides remain visible findings rather than being rewritten
  - eligible vivid light seeds preserve their authored solids while surface and on-subtle text resolve independently
- UI: 17 tests
  - all 12 supported Button cells produce normalized color/variant classes and data hooks
  - public declarations remain Base UI-free
  - pending focus and native form behavior remain intact
- browser: 80 passed + 4 intentional forced-colors skips
  - Chromium, Firefox, and WebKit desktop/mobile
  - matrix coverage, distinct state variables, axe, dark mode, reduced motion, forced colors where supported, 320px overflow, overlays, SSR, hydration, and forms
  - every curated family remains interactive and reports zero contrast findings

The canonical default theme currently produces 55 semantic/component diagnostics with zero failures in light and dark. The complete role audit reports light-mode minima of 4.50:1 for solid content, 4.56:1 for on-subtle content, 4.53:1 for surface text, and 3.30:1 for role borders; dark-mode minima are higher. All 80 curated Primary × Neutral × mode combinations produce zero failures.

The first independent UI review rejected whole-control pending opacity because compositing invalidated the verified foreground/background pair. Pending opacity was removed; spinner, cursor, `aria-busy`, and preserved focus now carry the state. The same correction pass also wired Button height and padding component tokens into rendered CSS with touch-size floors. The independent re-review returned **pass with no blockers or required polish**.

Mahiro's next foreground correction reduced the visual weight of outlined borders while retaining the 3:1 gate (canonical light-mode Button border ratios now range from 3.30 to 4.02). Filled Button borders now exactly match their background in default, hover, and active states; the browser specimen asserts the default and hover equality directly.

Mahiro then accepted the brighter Intent UI / Ant Design-adjacent posture. Light-mode Primary, Danger, Success, and Info preserve eligible authored solids rather than collapsing to a fixed dark target; Warning resolves to bright amber with dark content. Surface text is now separate from on-subtle content, making Danger Text/Outlined visibly brighter while Filled remains readable across all three subtle states. A scoped UI recheck found no palette blocker; its three Theme Editor minor fixes—44px mobile family targets, explicit Border evidence, and the missing shell text token—were applied.

## Boundary

This gate does not add Ant preset hues, `dashed`, or a visual-only `link` Button. Curated family selection is an authoring aid, not a public Button hue matrix. A new Settings/Theme Editor/Docs composition remains a separate whole-surface decision.
