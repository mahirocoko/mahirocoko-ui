# mahirocoko-ui agent guidance

## Current status

This repository is a private design-system prototype. Base UI 1.6.0 won the frozen foundation bake-off; the active visual gate is the owned color system and Button matrix. Publication readiness remains undecided.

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
- Tailwind CSS 4 is an internal UI build tool; the final package must ship compiled CSS.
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
- Canonical primary/neutral/success/info/warning/danger seeds derive separate light/dark base, hover, active, on-color, subtle default/hover/active, on-subtle, border, and surface-text roles. Preserve eligible authored brightness; solve only the pairs that miss their declared threshold. Do not expose copied numbered palettes as the consumer contract.
- Density derives from base control height with comfortable/compact presets.
- Minimal editor covers curated Primary/Neutral families, Advanced Hex for all canonical seeds, font family/base size, radius/control height, and Button/Field component tokens. Do not expand family count or turn it into a public Button hue matrix without a named use case and the full role gate.
- Semantic values derive from Global values and support explicit advanced overrides.
- Contrast failures must be visible; never silently emit inaccessible themes.

## Workflow

- Use pnpm only and exact dependency versions.
- Preserve `.agent-state` learning evidence.
- Do not commit, push, publish, or tag unless Mahiro explicitly asks.
- Run the narrowest useful check during iteration and the full root gate before handoff.
