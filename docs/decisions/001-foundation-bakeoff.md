# Foundation bake-off: Base UI

Status: Accepted for the private foundation prototype  
Date: 2026-07-15

## Decision

Use **Base UI 1.6.0** as the hidden primitive foundation for `@mahirocoko/ui`.

This decision selects behavior and integration machinery only. It does not select the final visual language. The next decision remains a rendered comparison between Base/Radix, Linear/Raycast, and Ant Design visual lenses.

## Frozen comparison

Both candidates implemented the same owned Button, TextField, Select, and Dialog contract, consumed the same theme variables and Tailwind class recipes, and rendered the same React Router Workspace Settings route.

Both candidates had to pass before scoring:

- production SSR and hydration without warnings
- native form serialization and route actions
- pending and error states
- keyboard Select behavior and focus return
- Dialog focus containment, Escape, outside-dismiss policy, and trigger return
- read-only Select behavior that remains focusable and preserves form value
- zero axe violations on primary routes
- reduced-motion behavior
- Chromium forced-colors checks
- Chromium, Firefox, and WebKit at 1440×900 and 390×844
- generated declarations without upstream type names

## Evidence

Each candidate finished the production browser matrix with **68 passing checks, 4 intentional non-Chromium forced-colors skips, and 0 failures**. The package-level checks also passed: 12 React Aria tests and 9 Base UI tests.

| Measure | React Aria 1.19.0 | Base UI 1.6.0 |
| --- | ---: | ---: |
| Candidate-attributed client JS, raw | 188,625 B | 150,348 B |
| Candidate-attributed client JS, gzip | 58,649 B | 50,554 B |
| Total client JS, gzip | 189,141 B | 181,046 B |
| SSR server bundle, raw | 1,189,645 B | 1,151,625 B |
| Adapter source lines | 359 | 378 |
| Reported production package graph | 38 packages | 28 packages |

Base UI's candidate-attributed client JavaScript was **8,095 B gzip smaller (13.8%)**. Its SSR build was 38,020 B smaller. React Aria required fewer adapter lines and offered simpler high-level composition, but Base UI aligned more directly with the owned read-only Select contract: its combobox exposes `aria-readonly="true"`; the React Aria lane could only keep a controlled button trigger closed and expose `aria-disabled="true"` while preserving the submitted value.

## Weighted score

The weights were frozen before implementation.

| Category | Weight | React Aria | Base UI |
| --- | ---: | ---: | ---: |
| Accessibility and behavior | 40 | 38.5 | 40.0 |
| React Router, SSR, and hydration | 20 | 20.0 | 20.0 |
| Developer experience and documentation | 15 | 14.0 | 13.0 |
| Bundle cost | 10 | 8.0 | 9.5 |
| Tailwind state styling | 5 | 4.5 | 4.5 |
| Maintenance risk | 10 | 7.5 | 8.5 |
| **Total** | **100** | **92.5** | **95.5** |

## Corrections applied equally

- Both Dialog adapters were corrected to compose an owned Button trigger without nesting native buttons.
- Both Button adapters were corrected to preserve focus while pending and block duplicate submission without becoming natively disabled.
- A shared Tailwind arbitrary-value ambiguity was corrected with explicit color/length type hints.
- The shared mobile JSON export region was changed to a read-only textarea after axe correctly identified an inaccessible scroll region.

Shared harness corrections were not counted against either candidate.

## Consequences

- Promote the Base UI implementation into `packages/ui`.
- Remove both experimental adapter packages and the temporary contract package after promotion.
- Keep Base UI types, compound anatomy, `render`, and event-details objects private.
- Ship compiled component CSS; consumers must not scan package source with Tailwind.
- Keep finite presentation axes in owner-local CVA/Tailwind `variants.ts`, derive their public unions from `VariantProps`, and merge caller classes through `cn`; reserve handwritten package CSS for global token bindings, keyframes, and capability selectors that remain clearer outside class strings.
- Keep each selected component as an owner-local source domain containing its implementation, types, presentation hooks, CSS, icons, and theme metadata; package root files only aggregate public JS and compiled CSS.
- Continue to expose the owned high-level API only.
- Keep destructive confirmation as a source recipe built on Dialog.
- Do not treat Fumadocs Base UI usage as a visual precedent.

Raw build and Playwright artifacts remain local under `.agent-state/artifacts/bakeoff/`.
