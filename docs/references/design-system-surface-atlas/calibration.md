# Mahiro calibration — Design System Surface Atlas

Status: foreground-selected responsibilities  
Calibrated: 2026-07-16

## DS-C01 — Theme Editor v1

Mahiro selected **all three** inspected authoring surfaces for different responsibilities:

### Intent UI Design Themes

Use as evidence for:

- strong color play without overwhelming the preview;
- multiple preview contexts (`Mixed`, `Dashboard`, `Table`, `Overlays`);
- compact role controls;
- locked axes and fast exploration;
- responsive, preview-first mobile authoring.

### Ant Design Theme Editor

Use as the information-architecture backbone for:

- Global versus Component ownership;
- Color/Size/Style categories;
- Seed versus generated/Map Token disclosure;
- realistic product preview;
- change count, configuration, review, save/export;
- zoom/fullscreen and preview-mode controls.

Do not inherit Ant's broken narrow-screen behavior.

### shadcn Create

Use as evidence for:

- compact style/base/theme/chart/font/icon/radius/menu axes;
- lock, shuffle, preset, and code workflow;
- realistic multi-card preview;
- responsive mobile preview with a bounded bottom authoring tray.

Do not import primitive switching or turn mahirocoko-ui into a style marketplace.

### Combined contract

```text
Ant layered ownership and change lifecycle
+ Intent color/context quality and restraint
+ shadcn compact exploration axes and responsive controls
+ mahirocoko-ui deterministic compiler, diagnostics, and owned API
```

This is not permission to merge every visible control into v1. The brief must prioritize current schema ownership and stage optional exploration tools behind the core authoring lifecycle.

## DS-C02 — Docs and component pages

Mahiro selected **all four** inspected documentation surfaces for separate responsibilities:

### Fumadocs

- search, product/category tree, article, and on-page navigation ownership;
- mobile docs collapse;
- prose/code/callout grammar;
- page actions such as Copy Markdown/Open where locally supported.

### Intent UI

- polished interactive preview before implementation detail;
- Preview/Code relationship;
- installation plus manual path;
- anatomy, complete examples/states, touch hitbox, and API.

### Ant Design

- `When To Use` before exhaustive examples;
- source, issues, edit, design, `LLMs.md`, and changelog provenance;
- Semantic DOM, Design Token, API, and FAQ depth.

Ant's current `390px` Button page is reject evidence due horizontal overflow and fragmented metadata/TOC.

### shadcn/ui

- concise preview/source relationship;
- command/manual installation;
- foundation and generated-source transparency where relevant;
- direct theming/configuration explanation.

Do not restore a Base UI/Radix switch or adopt copy-in ownership.

### Panda CSS responsibility

Mahiro named Panda CSS as part of the reference family. Its strongest role is the token mental model:

- define design tokens before configuration;
- distinguish Core and Semantic tokens;
- explain nesting, types, helpers, and CSS variables;
- cite standards influence;
- follow concepts with code.

Panda is not component-page or Theme Editor visual evidence.

## Promotion boundary

These are accepted **reference responsibilities**, not accepted mahirocoko-ui layouts. A fresh Theme Editor v1 and Docs/component-page brief must still define:

- exact current product job;
- preserved routes/content/API contracts;
- MVP versus later authoring controls;
- responsive interaction model;
- rendered comparison and acceptance gates.
