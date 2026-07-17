# Fumadocs Docs source adaptation

Status: active implementation evidence  
Target: `apps/docs` and bounded `@mahirocoko/ui` growth  
Inspected source: `/Users/mahiro/ghq/github.com/fuma-nama/fumadocs`  
Branch/commit: `dev` / `98a899ae4b751c2243bd1c41d4962cf8744eedd4`  
License: MIT

## Why this exists

The first Docs refinement treated Fumadocs mostly as rendered visual reference and approximated its sidebar, search, and TOC locally. Mahiro rejected that process: when a trusted source checkout already exists, inspect the implementation rather than guessing from screenshots. When the target design system lacks a generic behavior, add an owned component contract before recreating it inside the app.

## Source paths inspected

- `packages/base-ui/src/layouts/docs/index.tsx`
- `packages/base-ui/src/layouts/docs/client.tsx`
- `packages/base-ui/src/layouts/docs/slots/{container,header,sidebar}.tsx`
- `packages/base-ui/src/layouts/docs/page/index.tsx`
- `packages/base-ui/src/layouts/docs/page/slots/{container,toc,breadcrumb,footer}.tsx`
- `packages/base-ui/src/components/sidebar/{base,page-tree}.tsx`
- `packages/base-ui/src/components/dialog/{search,search-default}.tsx`
- `packages/base-ui/src/components/toc/{index,default}.tsx`
- `packages/base-ui/src/components/ui/{tabs,collapsible}.tsx`
- `packages/base-ui/src/components/tabs.tsx`
- `examples/react-router/`

The inspected Fumadocs docs app resolves `fumadocs-ui` to its Base UI implementation. That aligns with mahirocoko/ui's selected Base UI 1.6.0 foundation.

## Adapted implementation relationships

| Fumadocs evidence | mahirocoko/ui adaptation |
| --- | --- |
| Data/state tabs over Base UI Tabs | Public data-owned `Tabs` package component; Docs Preview/Code now consumes it |
| Base UI Collapsible with measured-height panel | Public `Collapsible` package component; Docs folder navigation and compact TOC consume it |
| Page-tree separators, active folders, nested pages, active-item auto-scroll | App-owned Fumadocs page-tree renderer using the package Collapsible behavior |
| Search input, active result, Up/Down/Enter navigation, keyboard footer | App-owned Docs search protocol composed through the existing package Dialog |
| `DocsPage` breadcrumb and previous/next footer | App-owned page composition driven by Fumadocs Core breadcrumb/page-tree utilities |
| TOC path geometry, clipped active segment, moving thumb | App-owned TOC renderer driven by `fumadocs-core/toc` |
| Compact sticky TOC with active heading and reading progress | App-owned responsive page composition using package Collapsible |

## Ownership boundary

`@mahirocoko/ui` owns generic behavior and stable public contracts. The Docs app owns Fumadocs content/tree data, React Router navigation, search API/result routing, page layout, TOC composition, copy, and mahirocoko/ui visual language.

The app does not install or restyle the complete Fumadocs UI package. It uses Fumadocs Core/MDX at runtime and adapts the inspected Base UI source boundaries through its own tested package. This preserves the canonical shared site rail and theme contract without pretending app-local keyboard/disclosure code is a design system.

## Non-copying boundary

Keep Fumadocs implementation quality and information architecture as evidence. Do not copy its yellow identity, logo, framework switcher, sponsor card, site-specific AI search, wording, or trade dress. All visible roles continue through mahirocoko/ui's authored blue/neutral semantic tokens.
