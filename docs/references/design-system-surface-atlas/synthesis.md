# Design System Surface Atlas synthesis

Status: matched inspection complete; ready for mahirocoko-ui brief translation  
As of: 2026-07-16

## Primary decision

No one reference should become mahirocoko-ui's visual or architectural template. The strongest direction is a deliberate combination of roles:

| mahirocoko-ui need | Strongest evidence | Adapt | Reject |
| --- | --- | --- | --- |
| Docs IA, search, tree, TOC, prose | Fumadocs | navigation ownership and mobile collapse | Fumadocs UI trade dress/package |
| Component page quality | Intent UI | preview/code, install/manual, anatomy, complete states, touch, API | React Aria API and exact styling |
| Exhaustive mature reference | Ant Design | When To Use, source/issues/change links, semantic DOM, tokens | catalog breadth and broken mobile page |
| Concise source/config docs | shadcn/ui | preview/code, command/manual, token explanation | copy-in ownership and foundation switching |
| Token mental model | Panda CSS | definition → core/semantic → taxonomy → code | Panda config as public contract |
| Layered Theme Editor IA | Ant Design | Global/Component, categories, map tokens, changes/save, product preview | Ant token names, preview, desktop overflow |
| Responsive visual theme exploration | Intent Themes | multi-context tabs, lockable roles, presets/random/copy/code, sticky mobile controls | flat token model and palette trade dress |
| Broad style-axis authoring | shadcn Create | compact axes, locks, shuffle/preset, realistic responsive preview | style marketplace and primitive choice |

## Recommended mahirocoko-ui Docs direction

### Shell

- Use Fumadocs Core/MDX and docs information architecture, as the repo already decided.
- Keep global docs navigation, component/category tree, article, and on-page structure as distinct owners.
- Preserve first-class search, mobile tree/TOC controls, and copy/open-source-style page actions where they match current ownership.
- Do not import Fumadocs UI or copy the exact three-column shell.

### Component page

Recommended sequence:

1. name, concise job, status/foundation metadata;
2. bounded interactive Preview/Code specimen;
3. installation/import and owned public contract;
4. anatomy and behavior ownership;
5. default, emphasis, semantic, disabled, pending, invalid, icon, long-content, and mobile examples as applicable;
6. accessibility and touch/keyboard behavior;
7. token metadata and override boundary;
8. API and source/change provenance.

This sequence combines Intent's quality/state discipline, Ant's use/provenance depth, and shadcn's concise source relationship without importing their APIs.

## Recommended Theme Editor v1 direction

### Authoring ownership

Use Ant's layered IA as the backbone:

```text
Global
→ generated / semantic roles
→ Component tokens
→ explicit overrides
```

Global categories remain Color, Typography, Size/Density, Shape, Shadow/Material, and Motion only where the current schema or a proven extension owns them.

### Preview ownership

Combine Intent Themes and shadcn Create:

- realistic multi-context product canvas;
- Settings, dense operational row, Docs prose/code, destructive dialog, empty/error, and mobile contexts;
- context tabs or a compact context switcher;
- responsive preview before decorative diagnostics;
- mode, viewport, zoom, and fullscreen controls;
- visual changes update cause → consequence immediately.

### Authoring lifecycle

Adapt Ant's explicit lifecycle:

- change count;
- scoped reset;
- review changed roles;
- save/export;
- inspect generated/map roles without making them the first surface;
- diagnostics remain visible supporting evidence, not the dominant canvas.

### Exploration tools

Intent/shadcn evidence supports optional:

- lock selected axes;
- compare or shuffle only unlocked candidate axes;
- curated family selection plus Advanced Hex;
- code/export endpoint.

Do not expose style/brand presets until repeated product use proves a safe ownership model. The current curated color families are authoring aids, not a public style marketplace.

## Responsive contract

Fumadocs, Intent UI, Intent Themes, shadcn docs, shadcn Create, and Panda all produced readable `390px` evidence. Ant's Button page and Theme Editor did not.

mahirocoko-ui must therefore treat responsive authoring as a product requirement rather than inherit Ant's desktop limitation:

- preview first on narrow screens;
- authoring controls in a drawer, drill-down page, or bounded bottom tray;
- no simultaneous three-column docs shell;
- no hidden off-canvas preview;
- preserve change/save/reset access;
- controls remain 44px/coarse-pointer safe;
- code and token values wrap or scroll inside owned containers, never the page.

## Distinctive mahirocoko-ui opportunity

The references individually cover docs, component examples, rapid theme exploration, layered authoring, or token explanation. mahirocoko-ui can combine them around its own stronger contract:

- deterministic typed JSON source;
- explicit Seed → generated/private → Semantic → Component → override ownership;
- contrast diagnostics per mode;
- high-level Base UI-backed public API;
- multi-context product preview;
- responsive authoring;
- reversible theme changes and export.

That combination is the product opportunity. Visual similarity to any named reference is not the goal.

## What this evidence does not authorize

- no Fumadocs UI import;
- no React Aria or Ant public API exposure;
- no Radix/Base runtime switch;
- no shadcn copy-in component ownership;
- no Panda config replacement;
- no Ant preset hue matrix;
- no style marketplace;
- no exact reference palettes, fonts, radii, spacing, shell, icons, examples, or trade dress;
- no claim that Theme Editor or Docs is now designed or implemented.

## Next implementation gate

Write a fresh Theme Editor v1 and Docs/component-page brief from this synthesis. Keep it planning-only until Mahiro accepts the information architecture and responsive authoring model.
