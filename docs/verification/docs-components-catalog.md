# Docs shared rail and Components verification

Date: 2026-07-17  
Status: claimed; awaiting Mahiro foreground verification

## Scope

- one canonical `site-rail` boundary across Header, Home, Docs, Components, and Footer
- `/components` catalog with exactly six truthful entries: Button, Text Field, Select, Dialog, Tabs, and Collapsible
- package-owned Base UI-backed Tabs and Collapsible contracts with private foundation types
- hand-authored component reference pages under `/docs/components/*`
- Preview/Code composed through package Tabs, flat category-group sidebar, accessible global search combobox, nested SVG active TOC, compact mobile TOC, breadcrumb, and previous/next page navigation
- Thai-default source content with `/en` English siblings across the active product
- full source retirement of `/specimen`, `/contract-lab`, `/workspace/settings`, and `recipes/workspace-settings`

The source relationship is recorded in [`docs/references/fumadocs-docs-source-adaptation.md`](../references/fumadocs-docs-source-adaptation.md). The inspected Fumadocs checkout is `dev` commit `98a899ae4b751c2243bd1c41d4962cf8744eedd4`.

## Automated evidence

The source-based baseline passed:

- `pnpm check`: Biome, workspace typecheck, Theme **19/19**, UI **35/35**, production package builds, and React Router client/server builds;
- `pnpm test:e2e`: **126 passed** across Chromium, Firefox, and WebKit desktop/mobile with **12 intentional skips**.

The later point-by-point foreground correction adds Thai-default i18n, system mono, header actions, readable catalog badges/chips, flat sidebar categories, and nested Fumadocs-style TOC paths. Its focused current evidence passes:

- Docs and UI typecheck;
- Dialog-focused UI tests **6/6** and UI contract tests **11/11**;
- Chromium desktop correction set **12/12** using one worker;
- Chromium mobile locale/navigation/catalog set **3/3** using one worker;
- axe across English primary routes plus Thai Home/Components/Button surfaces with zero violations;
- production builds run by the focused Playwright web server;
- `pnpm format:check` and `git diff --check`.

The full six-project browser matrix has intentionally not been repeated after this correction because Mahiro asked to minimize RAM use. Playwright is pinned to one worker for future runs. Baseline intentional skips were:

- desktop-only canonical rail geometry is skipped on mobile projects;
- the retired-route 404 gate runs once on Chromium desktop;
- forced-colors emulation runs only on Chromium.

The browser matrix covers:

- six-card catalog search/routing and exact source links;
- 1440/390/320 width safety and the shared canonical rail;
- Light/Dark persistence, Manrope/Noto Sans Thai loading, system-mono technical roles, and absence of the retired JetBrains Mono app font;
- Thai-default active product routes with `/en` English parity, locale-preserving navigation, localized search, and Thai `Intl.Segmenter` indexing;
- accessible search dialog with combobox/listbox/active-descendant semantics and Up/Down/Enter navigation;
- measured nested SVG desktop TOC, offset-path active thumb, compact mobile TOC/progress, and mobile category-group disclosure;
- package Tabs Preview/Code, orientation, disabled items, and keyboard activation;
- package Collapsible open/closed keyboard behavior and discoverable content policy;
- Button pending/disabled, Text Field validation, Select keyboard/read-only/disabled options, and Dialog focus/dismissal;
- reduced motion, forced colors, primary-surface axe scans, and historical visual-archive isolation.

## Rendered evidence

Ignored local artifacts for the exact source-based candidate:

- `.agent-state/artifacts/docs-app-v1/components-rebuild/fumadocs-source-final-catalog.png`
- `.agent-state/artifacts/docs-app-v1/components-rebuild/fumadocs-source-final-dark-desktop.png`
- `.agent-state/artifacts/docs-app-v1/components-rebuild/fumadocs-source-final-dark-mobile.png`
- `.agent-state/artifacts/docs-app-v1/components-rebuild/fumadocs-source-final-dark-mobile-nav-v3.png`
- `.agent-state/artifacts/docs-app-v1/components-rebuild/fumadocs-source-final-light-desktop.png`
- `.agent-state/artifacts/docs-app-v1/components-rebuild/fumadocs-source-final-light-mobile.png`
- `.agent-state/artifacts/docs-app-v1/components-rebuild/fumadocs-source-final-light-search.png`
- `.agent-state/artifacts/docs-app-v1/components-rebuild/fumadocs-source-pass-tabs.png`
- `.agent-state/artifacts/docs-app-v1/components-rebuild/fumadocs-source-pass-collapsible.png`
- `.agent-state/artifacts/docs-app-v1/review-round-1-components.png`
- `.agent-state/artifacts/docs-app-v1/review-round-1-docs-nested-toc-v2.png`
- `.agent-state/artifacts/docs-app-v1/review-round-1-mobile.png`
- `.agent-state/artifacts/docs-app-v1/review-round-1-mobile-nav.png`
- `.agent-state/artifacts/docs-app-v1/review-round-1-light.png`

The final manual Chromium pass found no console errors. A whole-surface UI review initially found one assistive-technology blocker: the visual search selection lacked active-descendant semantics. The final implementation now exposes combobox/listbox/option relationships and verifies the selected option ID in Playwright; other review refinements reduced catalog intro height, added persistent search-row boundaries, handled lone page-footer destinations, disabled TOC motion under reduced motion, and changed the expanded mobile page tree to a bounded overlay.

These renders and checks prove implementation state, not Mahiro's acceptance. The whole result remains claimed until his foreground verdict.
