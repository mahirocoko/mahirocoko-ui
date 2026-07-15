# Intent UI and Fumadocs quality bar

Status: active visual-system reference  
Audited: 2026-07-15

## Sources

- Intent UI `3.x` at `2999ddaa7bd174f9a0a60b9d6ca28aef3fa9a6d3`
- Fumadocs `dev` at `98a899ae4b751c2243bd1c41d4962cf8744eedd4`

These are quality and anatomy references. Do not copy their trade dress, public props, framework structure, palettes, or product-specific layouts.

## Shared evidence

Both projects earn polish through authored systems rather than ornamental layout:

- explicit sans and mono font roles
- semantic light/dark color vocabulary
- compact but deliberate type and vertical rhythm
- common geometry across Button, Input, and Select
- visible hover, focus, disabled, invalid, pending, and overlay states
- headless behavior behind thin owned components
- focused examples instead of one crowded component gallery
- responsive controls and bounded overlays

## Intent UI implementation evidence

High-signal files:

- `src/components/ui/button.tsx`
- `src/components/ui/input.tsx`
- `src/components/ui/field.tsx`
- `src/components/ui/select.tsx`
- `src/components/ui/dropdown.tsx`
- `src/components/ui/dialog.tsx`
- `src/components/ui/modal.tsx`
- `src/styles/app.css`
- `src/styles/typeset.css`

Adaptable patterns:

- 44px/16px touch controls that become approximately 36–40px/14px at desktop density
- intent-local button variables for background, foreground, border, icon, hover, and focus
- field-owned label/control/description/error rhythm
- input and Select sharing border, focus ring, invalid, disabled, and surface treatment
- stable Select option grids with wrapped descriptions and non-shifting checks
- explicit Dialog header/body/footer, a bounded scroll body, responsive footer, and optional close affordance
- self-hosted variable sans plus a technical mono role and authored font features

Do not copy React Aria props, slots, collection renderers, Tailwind state-plugin selectors, or overlay runtime variables. Reproduce outcomes through the owned Base UI-backed contract.

## Fumadocs implementation evidence

High-signal files:

- `packages/base-ui/src/components/ui/button.tsx`
- `packages/base-ui/src/components/dialog/search.tsx`
- `packages/base-ui/src/components/ui/popover.tsx`
- `packages/base-ui/src/layouts/docs/**`
- `packages/base-ui/css/lib/default-colors.css`
- `packages/base-ui/css/lib/base.css`
- `packages/tailwind/src/typography/styles.ts`
- `apps/docs/app/layout.tsx`

Adaptable patterns:

- Geist sans and JetBrains Mono as separate interface/code roles
- prose near 16/28 with explicit heading, paragraph, link, table, and code rhythm
- semantic contextual tokens instead of component-local hardcoded colors
- restrained preview wells, code blocks, callouts, and cards with clear `prose`/`not-prose` ownership
- responsive docs shell with bounded content widths, logical properties, and mobile drawers
- Base UI behavior wrapped by thin owned slots and state attributes

Fumadocs does not provide a complete reusable TextField or Select contract. Its search and language controls are product-specific and must not replace direct Base UI semantics.

## Minimum acceptance gate

- 44px touch and 36–40px desktop control geometry
- 16px narrow-screen input text and 14px desktop UI text
- visible focus treatment with at least a 2px boundary and 3:1 contrast
- associated labels, descriptions, and non-color invalid messaging
- pending actions that block duplication without losing focus
- Select typeahead, keyboard navigation, stable selected checks, descriptive options, and viewport bounds
- Dialog naming, focus containment/return, bounded body, responsive actions, and dismissal policy
- semantic light/dark tokens with WCAG AA text and state contrast
- rendered default, hover, focus, disabled, invalid, pending/open, dark, forced-colors, reduced-motion, long-content, and 320px evidence
- typography specimen accepted before whole-surface visual candidates resume
