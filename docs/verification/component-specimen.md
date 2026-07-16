# Component specimen verification

Date: 2026-07-15  
Status: automated gate passed; bounded foreground direction accepted by Mahiro

## Scope

The rejected first visual round exposed a component-level quality gap. The replacement gate rebuilds and verifies:

- Manrope Variable interface type, Noto Sans Thai Variable Thai fallback, and JetBrains Mono technical type
- Button intent, responsive sizes, icon rhythm, pending, and disabled states
- TextField label/control/help/error anatomy plus slots, invalid, read-only, and disabled states
- Select trigger alignment, descriptive options, stable check indicator, open state, and viewport bounds
- Dialog header/body/footer anatomy, close affordance, dismissal policy, centered desktop surface, mobile presentation, and bounded long-body scrolling
- light, dark, keyboard focus, forced colors, reduced motion, 320px, 390px, and desktop evidence

## Reference provenance

- Intent UI `3.x` at `2999ddaa7bd174f9a0a60b9d6ca28aef3fa9a6d3`
- Fumadocs `dev` at `98a899ae4b751c2243bd1c41d4962cf8744eedd4`
- Detailed adaptation boundary: `docs/references/intentui-fumadocs-quality-bar.md`

## Rendered evidence

Local, ignored artifacts are generated under `.agent-state/artifacts/specimen/`:

- `specimen-desktop.png`
- `specimen-mobile.png`
- `specimen-mobile-320.png`
- `specimen-select-desktop.png`
- `specimen-dialog-desktop.png`
- `specimen-dialog-mobile.png`
- `specimen-focus-desktop.png`
- `specimen-dark-desktop.png`
- `specimen-forced-colors.png`

The acceptance surface is `/specimen`.

## Automated evidence

- package tests: 16 theme + 17 UI
- current browser matrix: 122 passed + 4 intentional forced-colors skips across Chromium, Firefox, and WebKit on desktop/mobile
- component specimen checks:
  - no horizontal overflow at desktop, 390px, or 320px
  - 16px/44px narrow-screen input geometry
  - 14px/36px-or-greater desktop input geometry
  - pending Button remains focusable, exposes `aria-busy`, and renders a spinner
  - invalid field exposes `aria-invalid` plus associated error text
  - Select opens, exposes descriptive options, passes axe while open, closes with Escape, and restores focus
  - Dialog receives useful initial focus, passes axe when settled, closes with Escape, and restores trigger focus
  - long Dialog body scrolls independently while footer actions remain visible
  - dark is the application/specimen default; the light-preview round trip and restored dark mode both remain testable
  - Manrope and Noto Sans Thai font faces load, and the Thai specimen renders through the declared application stack
  - mobile index targets remain at least 44px tall
- the existing Chromium, Firefox, and WebKit desktop/mobile matrix continues to cover SSR, hydration, native forms, focus containment, forced colors, reduced motion, and primary-surface axe checks

The later color/Button extension is verified separately in `docs/verification/color-button-matrix.md`.

For open Dialog scans only, the test excludes Base UI's generated `[data-base-ui-focus-guard]` sentinels. WebKit exposes those inert, clipped guards as unnamed `role="button"` nodes to axe even though they contain no user content; all owned dialog content remains in the scan.

The final independent UI review returned **minor fixes with no blockers**. Its three remaining items—matching mobile visual/DOM action order, 44px coarse-pointer Select options, and a clean post-transition focus capture—were applied before this verification record was finalized.

## Acceptance boundary

This gate does not promote a whole-surface visual direction. Mahiro later accepted the bounded component/color direction and chose a docs-first strategy: the Docs App may use app-owned UI, while this specimen remains package evidence. Round 1 A/B/C remains rejected evidence.
