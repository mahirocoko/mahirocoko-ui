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

The original acceptance surface was `/specimen`. Mahiro retired that live route on 2026-07-17 after approving migration of its useful rendered gates into `/components` and `/docs/components/*`; the artifact packet below remains historical evidence.

## Automated evidence

- package tests: 19 theme + 29 UI
- current browser matrix: 122 passed + 4 intentional forced-colors skips across Chromium, Firefox, and WebKit on desktop/mobile
- component specimen checks:
  - no horizontal overflow at desktop, 390px, or 320px
  - 16px/44px narrow-screen input geometry
  - 14px/36px-or-greater desktop input geometry
  - pending Button remains focusable, exposes `aria-busy`, and renders a spinner
  - CVA owns Button's color/variant/size presentation classes and public axis unions derive from `VariantProps`; `cn` removes conflicting internal utilities when the caller supplies matching responsive utilities
  - runtime Button value lists live in `constants.ts`, stable object contracts use `I`-prefixed interfaces, and component presentation now lives primarily in owner-local Tailwind `variants.ts`
  - a blinded four-way structural-icon comparison at 16px/20px across matched Button, Field, Select, and Dialog contexts selected Lucide because it read most clearly; `LoaderCircle`, `CircleAlert`, `ChevronDown`, `Check`, and `X` now import directly with no package-owned SVG wrapper or public icon API
  - handwritten component CSS is limited to theme/global custom properties and the spinner keyframe; coarse-pointer targets now use Tailwind arbitrary media variants
  - a structural contract keeps implementations/constants/types/classes/variants/CSS/theme metadata inside owner-local component domains and prevents flat component files from returning to `src/`
  - the pre-refactor and final Mahiro-style Tailwind variant Button matrices have exact computed parity across 12 cells at desktop and mobile for geometry, typography, color, border, radius, and shadow
  - invalid field exposes `aria-invalid` plus associated error text
  - Select opens, exposes descriptive options, passes axe while open, closes with Escape, and restores focus
  - Dialog receives useful initial focus, passes axe when settled, closes with Escape, and restores trigger focus
  - long Dialog body scrolls independently while footer actions remain visible
  - dark is the application/specimen default; the light-preview round trip and restored dark mode both remain testable
  - Manrope and Noto Sans Thai font faces load, and the Thai specimen renders through the declared application stack
  - mobile index targets remain at least 44px tall
- the existing Chromium, Firefox, and WebKit desktop/mobile matrix continues to cover SSR, hydration, native forms, focus containment, forced colors, reduced motion, and primary-surface axe checks

The Tailwind-heavy ownership choice has an explicit payload cost. After externalizing the selected Lucide runtime dependency, the final package build is 37,609 B JavaScript (8,576 B gzip) and 41,134 B compiled CSS (7,534 B gzip); average rendered Button class text on the specimen is about 2,386 characters. In exchange, authored package CSS is down to 126 source lines including the 105-line theme alias contract, and component-only handwritten CSS is the five-line spinner keyframe. This is measured implementation evidence, not a claim that the payload tradeoff is automatically preferred for every future component; consuming apps still bundle the five imported Lucide glyphs they use.

The later color/Button extension is verified separately in `docs/verification/color-button-matrix.md`.

For open Dialog scans only, the test excludes Base UI's generated `[data-base-ui-focus-guard]` sentinels. WebKit exposes those inert, clipped guards as unnamed `role="button"` nodes to axe even though they contain no user content; all owned dialog content remains in the scan.

The final independent UI review returned **minor fixes with no blockers**. Its three remaining items—matching mobile visual/DOM action order, 44px coarse-pointer Select options, and a clean post-transition focus capture—were applied before this verification record was finalized.

## Acceptance boundary

This gate does not promote a whole-surface visual direction. Mahiro later accepted the bounded component/color direction and chose a docs-first strategy: the Docs App may use app-owned UI, while this retained record remains package evidence after the live Specimen route was retired. Round 1 A/B/C remains rejected evidence.
