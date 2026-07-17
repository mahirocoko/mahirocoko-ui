# Visual candidate brief

## Current reality

- Base UI 1.6.0 is the accepted hidden behavior foundation.
- `@mahirocoko/theme` resolves one typed seed into light/dark semantic roles and component variables.
- `@mahirocoko/ui` owns Button, TextField, Select, Dialog, Tabs, Collapsible, component token metadata, and compiled CSS.
- The current shell is an evidence application, not an accepted visual baseline.
- The first A/B/C settings comparison was rejected by Mahiro. Its component anatomy, typography, and UI polish were below the minimum bar even where composition differed.

## Taste thesis

`mahirocoko/ui` should feel precise, adaptable, and evidence-led so Mahiro can trust theme changes and reuse components across personal React projects, without becoming a generic component-gallery dashboard or copying a reference product's trade dress.

## Design read

This is a working-surface comparison for a private design-system workbench. It must make settings, inheritance, state, and action hierarchy easy to inspect while preserving the exact same component behavior, content inventory, and responsive order in every lane.

## Minimum quality bar

- Study current Intent UI and Fumadocs implementation evidence for component anatomy, typography, spacing, focus, validation, overlays, docs rhythm, and responsive behavior.
- Use those projects as quality references, not as permission to copy their trade dress, APIs, framework structure, or palette.
- Pass standalone Button/TextField/Select/Dialog/Tabs/Collapsible and typography evidence before building another whole-surface comparison.
- A polished layout is ineligible while any primitive still reads as a raw demo control or generic Tailwind recipe.

## Mode and strategy

Greenfield component-and-visual-system reset. First rebuild the shared component recipe and type system, then prove the same system across Settings, Theme Editor, and Docs. The accepted behavior, routes, labels, form meaning, and accessibility contracts are preservation boundaries.

## Matched structure

Each candidate renders:

1. candidate switcher and selected foundation context
2. workspace navigation
3. General identity fields
4. Region and language defaults
5. resolved theme roles and action hierarchy
6. destructive confirmation through the same Dialog

## Superseded candidate isolation

- Candidate A tests a quiet, line-led, compact workbench with minimal container weight.
- Candidate B tests a dark, command-oriented, dense workbench with stronger operational contrast.
- Candidate C tests a light, layered, explicit settings workbench with clearer container hierarchy.

Mahiro selected Neither. Keep the routes as rejected evidence until the replacement round is ready; do not promote or refine one of them as the baseline by default.

## Verification

- standalone component/typography specimen at desktop and mobile widths
- Settings, Theme Editor, and Docs rendered with the same accepted component system
- 1440×900 and 390×844 rendered captures for any new candidates
- interaction smoke for Select and Dialog in each lane
- zero axe violations per route
- no horizontal overflow at 320px
- reduced-motion and keyboard focus behavior inherited from the selected component package
