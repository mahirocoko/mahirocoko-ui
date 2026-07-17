# Docs App layout reference audit

Date: 2026-07-16  
Status: live reference correction for Docs App V1 Phase A  
Retention: project-private prose; raw third-party captures remain uncommitted under `/tmp/mahirocoko-ui-docs-reference/`

## Why this audit exists

Mahiro rejected the first Docs App Phase A composition after its automated and independent review gates passed. The implementation had truthful content and correct behavior, but its section grammar still felt invented in isolation. This audit inspects the current public Home and Docs surfaces of Shadcn, Fumadocs, and Intent UI to understand how mature component/documentation products structure proposition, proof, section rhythm, and mobile collapse.

This is anatomy evidence, not permission to copy visual identity, source code, component APIs, copy, palettes, or trade dress.

## Evidence contract

- Live public surfaces inspected in Chrome at `1440×1000` and `390×844`.
- Desktop/mobile screenshots, accessibility snapshots, DOM headings, page height, and overflow were inspected.
- Inspection date and observed versions are current only for 2026-07-16.
- Motion, every interaction state, and complete accessibility quality were not audited.
- Raw screenshots remain outside the repository.

## Shadcn

Surfaces:

- <https://ui.shadcn.com/>
- <https://ui.shadcn.com/docs>

Observed Home height: `1888px` desktop, `1019px` mobile.

### Home anatomy

1. One global navigation row with direct product destinations, documentation search, repository signal, and one creation action.
2. One centered proposition block: announcement, H1, concise explanation, one primary action.
3. One dominant proof field immediately below the proposition: a dense masonry-like composition of real component/application fragments.
4. A minimal source/footer statement. No separate feature, methodology, architecture, or repeated marketing chapters.

The proof field carries most of the product identity and credibility. It is not a screenshot inside a decorative frame; it is the page's main visual body.

### Mobile behavior

- Header collapses to Menu + essential repository/product actions.
- Proposition remains centered and concise.
- The large proof field preserves its visual role by becoming a clipped/cropped dense composition rather than stacking every panel into a very long page.
- The entire Home remains close to one mobile screen plus proof and footer.

### Docs anatomy

- Desktop uses three working regions: left documentation tree, dominant prose/article column, and right On This Page/support region.
- Article opening combines H1, concise lead, page actions, and previous/next controls without a presentation hero.
- Main prose uses ordinary document rhythm; cards appear only when the content represents grouped objects.
- Mobile removes both side columns and keeps the article as the primary object. Navigation becomes a top Menu; page controls stay near the title.

### Keep / Adapt / Reject

- **Keep:** ruthless Home compression, immediate real component proof, artifact-led credibility, content-first mobile Docs.
- **Adapt:** use one dominant executable system canvas rather than Shadcn's broad component masonry. At audit time mahirocoko/ui owned four primitives; the later source-first correction added Tabs and Collapsible from proven Docs reuse pressure.
- **Reject:** exact centered hero, monochrome palette, pill treatment, masonry geometry, copy, and public/open-source signals.
- **Reference fit:** exemplary proof prioritization; near-miss for brand expression because direct imitation would erase mahirocoko/ui's ownership model.

## Fumadocs

Surfaces:

- <https://www.fumadocs.dev/>
- <https://www.fumadocs.dev/docs>

Observed Home height: `6611px` desktop, `9482px` mobile.

### Home anatomy

1. Compact global header with wordmark, primary destinations, search, theme controls, and repository.
2. Large branded hero environment combining proposition, actions, distinctive raster/halftone material, and an inspectable Docs product surface overlapping the lower hero.
3. One editorial manifesto sentence bridging hero and product sections.
4. A sequence of artifact-led chapters: terminal tryout, testimonial panel, Docs screenshot, theme customization proof, writing/content examples, composability/adapters, search, CLI, adjacent Fumapress product, open-source/contributor proof, and final build action.
5. Chapter H2s are generally compact and centered; the artifacts and code samples carry the hierarchy rather than another oversized headline for every section.

### Mobile behavior

- Hero preserves the branded environment and lets the Docs product preview enter from the lower edge.
- Navigation becomes a single compact row.
- Desktop grids become one-column artifact sequences, making the page materially longer but preserving each proof role.
- Product screenshots/code stay readable rather than shrinking into texture.

### Docs anatomy

- Desktop is a dedicated working surface rather than the marketing shell: full-height left product/sidebar with brand, search, source selector, and grouped tree; central article; right branched On This Page rail.
- Page header carries title, description, Copy Markdown/Open actions, then content.
- Mobile uses a compact product/search/menu row plus a second current-section selector. Article content gets the full width.

### Keep / Adapt / Reject

- **Keep:** product proof inside the hero, chapter variation, artifact-led sections, distinct presentation vs working Docs anatomy, compact chapter headings.
- **Adapt:** use real component/theme/recipe artifacts as our media because mahirocoko/ui has no approved brand illustration or halftone asset system.
- **Reject:** orange/olive palette, halftone sphere, overlapping black Docs window, exact card grids, testimonial styling, and long feature-tour scope unsupported by the repo.
- **Reference fit:** exemplary brand-and-proof integration; currently unproven as mahirocoko/ui's material direction because the concurrent Atlas and asset language are not foreground-approved.

## Intent UI

Surfaces:

- <https://intentui.com/>
- <https://intentui.com/docs/getting-started/installation>

Observed Home height: `4217px` desktop, `5985px` mobile.

### Home anatomy

1. One persistent top navigation aligned to a full-page vertical rail system.
2. Large left-aligned proposition, practical explanation, and two direct actions.
3. A continuous bordered component field rather than isolated marketing sections:
   - Overlays header → live trigger grid;
   - Control header → real checkbox/radio/switch forms;
   - starter-kit relationship row;
   - one separate centered Blocks proposition;
   - broad categorized component directory;
   - setup/resource directory;
   - restrained open-source block and information-rich footer.
4. The rail/grid is structural. Most visual density comes from actual components and lists, not decorative media.

### Mobile behavior

- Header collapses to menu, wordmark, and essential external/product actions.
- Proposition remains left aligned with practical line length.
- Live component grids retain the rail and use two-column arrangements where touch/legibility allow.
- Sections remain connected by shared borders instead of becoming detached cards.

### Docs anatomy

- The same global rails continue into Docs.
- Desktop uses left grouped tree, central article, and right TOC/ad rail under the same global header.
- Lists use shared bordered rows; page actions sit beside the title; active navigation is a thin blue edge.
- Mobile removes sidebars, keeps a compact global header, exposes TOC and previous/next controls near the title, and lets content occupy the full width.

### Keep / Adapt / Reject

- **Keep:** one continuous host grid, real controls as section content, component directory as navigation, presentation/Docs shell continuity, restrained chapter copy.
- **Adapt:** a smaller executable field organized around Theme → UI → Recipe rather than Intent's large public catalog.
- **Reject:** exact blue, rail dimensions, component examples, footer wordmark scale, public catalog copy, React Aria claims, and visual trade dress.
- **Reference fit:** exemplary for a component-system front door and the closest structural reference to mahirocoko/ui's current evidence set.

## Pairwise synthesis

### What the rejected candidate got wrong

- It treated methodology and ownership as equal marketing chapters. Mature references let real components, code, product windows, or directories dominate.
- Its main proof was one small three-column panel. Shadcn turns proof into almost the whole Home; Intent turns proof into the page structure; Fumadocs lets proof enter the hero and recur in varied artifact chapters.
- It repeated explanatory section openings. The references use either one compressed proposition (Shadcn), compact artifact chapter labels (Fumadocs), or continuous section rails (Intent).
- It gave the decision chronology too much visual space for a front door. Decisions belong in Docs/Lab links unless one decision materially explains the current artifact.
- It preserved every proof role on mobile by stacking, creating a long document rather than selecting/cropping the dominant evidence relationship.

### Recommended composition family

Use **Intent's continuous host field + Shadcn's proof density**, with Fumadocs supplying only the principle that the primary product artifact should enter the first viewport and that later chapters need varied proof roles.

This is not a visual blend. The product-derived object is an **executable system sheet** showing how one theme decision travels through owned components into an app-owned recipe. That object should determine the page geometry.

## Revised Phase A section map

The prior six-chapter map is superseded.

### 1. Compact product header

- Wordmark, Docs, Components/Lab, Theme.
- One search affordance may remain deferred until the Docs workspace earns it.
- Mobile keeps Menu/wordmark plus Docs or Lab; no duplicate CTA.

### 2. Concise proposition

- One left-aligned H1 and short product truth.
- Primary action: Docs. Secondary: inspect components/Lab.
- No separate metadata line, announcement pill, or architecture explanation.
- The executable system sheet must begin in or immediately after the first viewport.

### 3. Executable system sheet — dominant page object

One continuous bordered canvas, not a small card. It must use real current code/data and visibly connect:

```text
Theme input / resolved roles
→ owned component behavior and states
→ inspectable component documentation
```

Required proof inside the field:

- current primary/neutral/status role consequences;
- real Button, TextField, Select, and Dialog interactions;
- one compact live package interaction or direct truthful component transition;
- clear links to Theme docs, Components catalog, and component reference pages;
- private/not-public status without marketing metrics.

Desktop may use an asymmetric grid. Mobile must preserve the field as a selected one- or two-column sequence; it may crop or defer secondary cells rather than stack every desktop panel.

### 4. System directory

A compact categorized directory replaces separate Ownership and Method chapters:

- Theme — model, roles, runtime, export;
- Components — Button, TextField, Select, Dialog;
- Decisions/Archive — bake-off, color matrix, rejected candidates.

This is navigation with truthful availability, not a feature-card grid.

### 5. Restrained handoff and footer

- Short private-foundation status.
- Docs primary link, Components secondary link.
- No oversized colored CTA slab or second marketing thesis.

Expected target: roughly `1800–2600px` desktop rather than a multi-chapter marketing page. Mobile length may be larger, but secondary proof must be selectively collapsed instead of mechanically stacked.

## Docs workspace implication

Phase C should not reuse the landing composition. All three references converge on:

- compact global product context;
- left grouped documentation tree on desktop;
- dominant article column;
- right TOC only when useful;
- page-local actions beside title/description;
- mobile content-first collapse with navigation/TOC controls near the top.

Fumadocs Core may continue to provide page tree/search/content capability. The final surface remains app-owned.

## Decision

The previous Phase A composition is rejected evidence. Rebuild `/` from the revised map before asking Mahiro for another foreground verdict. Automated tests and an independent reviewer can only establish eligibility; they cannot substitute for owner acceptance.

## Implementation checkpoint

The first reference-driven replacement followed this map and passed its automated/independent eligibility gates, but Mahiro foreground-rejected its light visual system. The active correction retains the executable Theme → UI → Recipe relationship while changing the whole Docs App to a dark Intent UI-informed rail/surface system, Manrope + Noto Sans Thai typography, restrained Mac-product polish, and one shared root header/footer across every route. Do not restore or call the light checkpoint accepted.
