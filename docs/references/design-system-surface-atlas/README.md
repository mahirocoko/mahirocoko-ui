# Design System Surface Atlas

Status: active matched-reference study  
Frozen: 2026-07-16  
Owner: Mahiro

## Why this is separate

The broad [Frontend Visual Language Atlas](../visual-language-atlas/README.md) helps name brand, marketing, commerce, and product-surface directions. It does not answer how mahirocoko-ui's documentation, component examples, theme authoring, search, navigation, or token explanation should work.

Mahiro explicitly named the correct reference family for that job:

- Fumadocs
- Intent UI
- Ant Design
- shadcn/ui
- Panda CSS

This corpus studies matched design-system/docs surfaces rather than treating general marketing restraint as authoring evidence.

## Research questions

1. How should mahirocoko-ui Docs organize navigation, search, prose, examples, and code without importing Fumadocs UI trade dress?
2. What makes a component page useful beyond a visual gallery?
3. How should Theme Editor expose Seed → generated/semantic → component/override ownership while keeping diagnostics secondary?
4. Which preview contexts prove a theme across real product relationships?
5. Which patterns belong to docs/application composition, and which justify reusable token/component contracts?

## Reference roles

### Framework and documentation systems

- **Fumadocs** — docs IA, search/navigation concepts, prose/code/example relationships
- **Panda CSS** — token/theme explanation, configuration documentation, styling-system mental models

### Component and theme systems

- **Intent UI** — component anatomy, states, typography, example restraint
- **Ant Design** — mature component documentation and layered Theme Editor/token authoring
- **shadcn/ui** — component/source distribution, concise examples, theming/configuration docs

No reference is complete evidence for every layer.

## Matched surfaces

### Docs/component set

- Fumadocs docs shell/navigation/search/customization
- Intent UI Button and sidebar/block surfaces
- Ant Design Button and component overview
- shadcn/ui Button and docs shell/sidebar
- Panda CSS docs shell as a configuration-documentation counterpoint

### Theme/token set

- Ant Design Theme Editor and customize-theme guidance
- Panda CSS theme and token guidance
- shadcn/ui theming and components configuration
- Fumadocs theme/customize-UI guidance
- Intent UI setup/dark-mode guidance where explicit authoring UI is absent

## Evidence boundary

- Live browser renders establish current visual/anatomy evidence.
- Official Markdown, `llms.txt`, source commits, and package versions establish textual/current-reality evidence.
- A docs framework is not automatically a component-system visual precedent.
- A component library's marketing shell is not automatically Theme Editor evidence.
- Raw third-party screenshots remain under `/tmp` and are not committed.
- Findings may change docs composition, preview contexts, role explanations, or tests only after translation through the current repo contract.

## Existing project evidence

- [Intent UI and Fumadocs quality bar](../intentui-fumadocs-quality-bar.md)
- [Foundation bake-off](../../decisions/001-foundation-bakeoff.md)
- [Color system and Button matrix](../../decisions/002-color-system-and-button-matrix.md)
- [Visual candidate brief](../../visual-candidate-brief.md)

## Files

- [`corpus.json`](corpus.json) — frozen source/surface inventory
- `observations/` — matched live and source observations
- `synthesis.md` — implications and rejection boundaries after inspection
- [`calibration.md`](calibration.md) — Mahiro's selected reference responsibilities
