# Matched surfaces 01 — docs, components, tokens, and theme authoring

Status: completed  
Inspected: 2026-07-16, public live surfaces  
Viewports: `1440×1000` and `390×844`

Raw screenshots remain session-local under `/tmp/mahirocoko-ui-design-system-atlas/`; only observations and byte hashes are retained here.

## DS01 — Fumadocs

### Docs shell

- **Observed job**: navigate a large documentation tree while preserving readable prose, local page actions, search, and section orientation.
- **Desktop anatomy**: persistent left product/category/tree sidebar with search → bounded article column → right on-page tree; page-level `Copy Markdown` and `Open` actions sit below the title.
- **Mobile transformation**: both sidebars collapse; a compact top bar and category selector preserve orientation; article/actions become one linear column without overflow.
- **Useful evidence**: search prominence, distinct global/tree/on-page navigation ownership, readable prose width, section-linked TOC, source/AI-oriented page actions.
- **Boundary**: this proves docs-framework anatomy, not a component-system visual default. mahirocoko-ui already uses Fumadocs Core/MDX concepts and must not import Fumadocs UI trade dress.

### Theme guidance

- **Observed job**: explain setup, preflight effects, light/dark, RTL, width, color, and typography through prose and code.
- **Useful evidence**: theme documentation belongs in the same navigable docs grammar and should state side effects before customization.
- **Limitation**: no live token authoring or product-context preview; this is explanatory documentation, not Theme Editor evidence.

### Artifact hashes

- docs desktop — `baa3006c9f42f372e3fe29fc45e37afdca3b09599a12473caece596c1353964c`
- docs mobile — `8bdfb47b0cb9413122066d367dd0a45baf34625b1c3838ba9deef59532751b46`
- theme desktop — `fe422c8c74df45251447a940fcbf8f2c339df6045a4343664e168c1675848b5e`
- theme mobile — `86124fa3391e2cc0ddcb84935a3ecded0b02bf93537ab61ea1bd9ed53e0fa798`

## DS02 — Intent UI

### Button documentation

- **Observed job**: teach installation, anatomy, complete variants/states, touch behavior, and API while letting users inspect and copy source.
- **Desktop anatomy**: global nav → component tree → article → on-page TOC; the component starts with a bounded Preview/Code well, then CLI/manual installation, anatomy, examples, touch hitbox, and API.
- **Mobile transformation**: sidebars become Menu/TOC controls; Preview/Code and package-manager/code surfaces remain readable without horizontal overflow.
- **Useful evidence**: preview before setup detail, state-focused example sequence, explicit touch-hitbox section, manual plus registry installation, copy/source affordances.
- **Boundary**: adapt quality/state/anatomy outcomes through the owned Base UI API; do not copy React Aria contracts, registry commands, exact component styling, or three-column shell.

### Intent UI Design Themes

- **Observed job**: rapidly explore color, radius, and font relationships against mixed product contexts, then copy or get code.
- **Desktop anatomy**: broad intro → context tabs (`Mixed`, `Dashboard`, `Table`, `Overlays`) → large live component canvas → sticky bottom controls for presets, random, copy, code, fonts, locked role colors, and radius.
- **Mobile transformation**: preview contexts remain first; controls become a compact sticky horizontal authoring tray; no page overflow observed.
- **Strong evidence**: role-specific color selection, lockable axes, preset/random exploration, multiple contexts, responsive authoring, and visual restraint.
- **Limitation**: the observed surface appears flatter than mahirocoko-ui's Seed → generated/semantic → component/override ownership and does not foreground diagnostics or change review.
- **Boundary**: use its preview variety and compact role controls as evidence, not its exact palette families, commercial UI, or flat authoring model.

### Artifact hashes

- Button desktop — `fbb97c5847167ae32cc6b23368b17a35b568d45461263e99412b4fc07d7ec861`
- Button mobile — `978eed7e6908b387dcaecaafd4d0d0c862fe8fc26c87fc15a264f8df6f39480b`
- Themes desktop — `d92e940c1adf0aeec9fc817f788f822b48aa00a252b83c29849eab30ba583ef3`
- Themes mobile — `6b64ef228138695909aa4ff5cf37b57d94d07e166c415249060bccf2d384c628`

## DS03 — Ant Design

### Button documentation

- **Observed job**: document a mature component contract with use guidance, exhaustive examples, API, semantic DOM, tokens, source/issues, and design rationale.
- **Desktop anatomy**: component tree → article → on-page TOC; title metadata links import, GitHub source, issues, edit, design, `LLMs.md`, and changelog; `When To Use` precedes a large example catalog.
- **Strong evidence**: explicit usage semantics, source/issue/change provenance, exhaustive state/examples, semantic DOM and design-token sections.
- **Current mobile failure**: at `390px`, metadata and right TOC remained side by side, produced horizontal overflow, and collapsed text into narrow vertical fragments. This state is reject evidence, not a pattern to adapt.

### Theme Editor

- **Observed job**: edit layered global/component tokens against a realistic product page and save a reviewed configuration.
- **Desktop anatomy**: Global/Component ownership → Color/Size/Style categories → seed roles with expandable Map Tokens → large Page/Overview product preview → change count, Config, Save, zoom, fullscreen, and mode controls.
- **Strong evidence**: layered token ownership, real product-context preview, generated/map disclosure, component editing, explicit change lifecycle, and canvas controls.
- **Current mobile limitation**: desktop authoring chrome overflows at `390px`; the preview disappears off-canvas. Treat Ant's editor as a desktop IA reference, not responsive implementation evidence.
- **Boundary**: borrow information architecture and authoring lifecycle, not Ant token names, palette, component catalog, enterprise preview, or surface trade dress.

### Artifact hashes

- Button desktop — `00d9244c6ca8699c3b3cc4e8d625c4683721d4618d3b09b50551311c8d385ec4`
- Button mobile — `26288c9b477c2938dab45c8cc55ab6bf6b3f9b79925845fe0aeacbe78ee79c08`
- Theme Editor desktop — `b608a0aaec0cae938813752bbb67f75e213a48efee20ff8f53af0e3da1e45d0a`
- Theme Editor mobile — `d24ab575b5fc8fc8d631aec3a94f5523b37ba643ba9f8afeedf5f7b0e9cceaed`

## DS04 — shadcn/ui

### Button documentation and theming

- **Observed job**: show a source-distributed component, select a primitive foundation, preview/copy code, install it, and explain CSS-variable theming.
- **Desktop anatomy**: docs tree → article → on-page TOC; Base UI/Radix switch → combined preview/code well → command/manual installation → usage/variant examples/API.
- **Mobile transformation**: sidebars collapse; preview/code, installation, and theming prose remain readable without overflow.
- **Useful evidence**: concise source-first explanation, preview/code relationship, foundation visibility, command/manual paths, and semantic-token documentation.
- **Boundary**: mahirocoko-ui is a versioned owned package, not copy-in source distribution; foundation switching is frozen and must not return.

### shadcn Create

- **Observed job**: configure a broad visual preset against a realistic multi-card financial surface, shuffle/lock axes, and export code.
- **Desktop anatomy**: compact left authoring rail for style, base color, theme, chart color, heading/font, icon library, radius, and menu treatment → large multi-context product canvas → preset, shuffle, and code actions.
- **Mobile transformation**: product preview stays first; authoring controls move into a bounded bottom tray and remain usable without page overflow.
- **Strong evidence**: broad but compact axis ownership, lock/shuffle workflow, realistic preview, responsive authoring, and code endpoint.
- **Limitation**: axes are presented as preset/style choices rather than mahirocoko-ui's generated semantic diagnostics and component-token layering.
- **Boundary**: do not turn Theme Editor into a style marketplace, restore multiple primitive foundations, or copy shadcn presets/naming.

### Artifact hashes

- Button desktop — `920b8a4dfcef011020d8bde30111af300401d352a01c9f63d41ca1a723864f19`
- Button mobile — `52a6f38aad1f562ccd07c4158fea0d60e839bf69b637c5f7d4312fdf8de3ef2c`
- theming desktop — `82ae656ca74b31be7542ce52167e2047b2dcc81aeb409898d098f57d7935a514`
- theming mobile — `2b949613ee18ec03346878e76a405374711ffcd0291c5d744a87761d1d8a1dc1`
- Create desktop — `ab53b171837581d70b1eb0133384f724a7e19f7440ffa335190335533eb4a8a9`
- Create mobile — `665f6ffb40e5de624ebaad532c31e9b5d219d87460cf54b2c2264e25e38d0204`

## DS05 — Panda CSS

### Token documentation

- **Observed job**: teach core/semantic token concepts, nesting, types, helpers, and CSS-variable output through standards-aware prose and code.
- **Desktop anatomy**: docs categories → bounded article → detailed on-page token-type tree; definition and W3C-format note precede configuration examples.
- **Mobile transformation**: navigation collapses cleanly; breadcrumb, page actions, prose, callout, and code sequence linearly without overflow.
- **Strong evidence**: platform-agnostic definition first, core versus semantic distinction, standards provenance, explicit token taxonomy, and code that follows the mental model.
- **Limitation**: Panda is a styling/token system; it provides no component specimen or integrated Theme Editor product canvas.
- **Boundary**: use explanation order and terminology evidence, not Panda config shape, yellow brand, or token implementation as mahirocoko-ui's public contract.

### Artifact hashes

- tokens desktop — `c31b29013506a8153db9861e3cc248c010ef3f2d88aafd5adeeebcc5d41b7c59`
- tokens mobile — `dcda410ee770d090e4c99083bfce8e6407e6e3d4bd699f0c1047ceda1e534f62`

## Evidence closure

All five named reference families now have live rendered evidence at the role they actually serve. Ant's desktop Theme Editor remains the strongest layered-authoring IA reference; Intent Themes and shadcn Create add materially better responsive and rapid-exploration evidence; Fumadocs owns docs-shell grammar; Intent UI owns the strongest bounded component-example anatomy; Panda owns the clearest token-concept sequence; shadcn contributes concise source/configuration relationships.
