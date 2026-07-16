# Mahiro taste calibration

Status: active register with five foreground calibration rounds

Taste is recorded as a decision for a named job, not as a universal attractiveness score.

## Review questions

For each reference or pair:

1. Which one belongs more convincingly to its product without relying on the logo?
2. What dominates first, and should it?
3. Which typography, material, media, or motion decision caused the reaction?
4. What would still work if the brand assets were removed?
5. What is attractive but wrong for this job?
6. What did the rejected option do better?

Before asking Mahiro to choose, explain every abstract label in plain language with: what is visibly on screen, what behavior it creates, and which product job it may suit. Do not ask with compressed phrases such as `companion ritual`, `quiet chrome`, `proof carrier`, or `trust posture` without a concrete example.

## Verdict vocabulary

- **Strong fit** — coherent and recognizably suited to the named job.
- **Useful part** — one relationship is adaptable, but the whole direction should not transfer.
- **Neutral** — competent but not informative for the current decision.
- **Reject for job** — dominant decisions conflict with the job, brand, proof, or usability.
- **Unproven** — available evidence cannot support a verdict.

## Calibration entry

```yaml
calibration_id: C-YYYY-MM-DD-NN
observation_ids: []
surface_job: string
verdict: strong-fit | useful-part | neutral | reject-for-job | unproven
liked:
  - observable decision
disliked:
  - observable decision
reason:
  - brand-fit
  - hierarchy
  - typography
  - material
  - density
  - motion
  - proof
  - usability
scope:
  allowed:
    - future brief
    - recipe exploration
    - specimen context
  not_allowed:
    - package default
    - token schema change
    - public API change
evidence_links: []
revisit_when: string
```

## Promotion rule

A repeated preference may become a conditional project principle only when:

- it appears across materially different evidence;
- counterexamples and job boundaries are recorded;
- it can be stated without source-specific trade dress;
- Mahiro explicitly approves the durable scope.

## C-2026-07-16-01 — Technical product marketing

Evidence: `O-S01-01` Linear, `O-S02-02` Raycast, `O-S11-02` Framer  
Surface job: Mahiro personal technical product; design-system direction versus campaign `wow`

### Mahiro verdict

- **Framer — strong fit for design-system exploration**: Mahiro prefers how Framer plays with color while keeping the product workbench central.
- **Raycast — strong personal preference / useful campaign-material evidence**: Mahiro also likes Raycast and considers its glass/shadow execution stronger for `wow` impact.
- **Linear — not selected in this round**: retain as proof/hierarchy evidence; do not infer a broad dislike without a direct verdict.

### Observable preference

- Product proof should remain large and tangible rather than disappearing behind atmosphere.
- A technical surface may use stronger color relationships than a monochrome workbench when the color still supports product hierarchy.
- Glass and shadow can create meaningful impact when resolved with Raycast-level restraint and depth; this is not approval for generic glassmorphism.
- `Design-system fit` and `campaign wow` are separate judgments and may have different winners.

### Allowed scope

- Use Framer's cause → consequence workbench and color relationship as evidence for a future Theme Editor/preview-canvas candidate.
- Use Raycast's glass/shadow relationship as one isolated material comparison lane or project-owned campaign surface.
- Compare matched content/states before promoting either relationship.

### Not allowed

- Do not copy Framer's editor, black shell, blue imagery, typography, or AI claims.
- Do not copy Raycast's red ribbon, dark nav, announcement capsule, exact glass values, or glow.
- Do not add a package-wide `Framer`, `Raycast`, `glass`, or `wow` preset.
- Do not interpret this calibration as a universal preference for dark UI.

Revisit when: Theme Editor v1 has a matched rendered comparison separating color relationship from glass/shadow material.

## C-2026-07-16-02 — Hardware brand expression

Evidence: `O-S05-01` Teenage Engineering, `O-S06-03` Nothing  
Surface job: memorable consumer/prosumer hardware brand and campaign system

### Mahiro verdict

Both are strong fits with complementary roles.

- **Teenage Engineering**: Mahiro likes the proprietary graphic world, typography/illustration identity, and ability to vary campaign mood without losing the hardware brand.
- **Nothing**: Mahiro likes product material as the brand language and the use of fashion photography with glass/frosted layers.

### Observable preference

- A strong brand system may support large campaign variation if identity remains recognizable through original type, graphics, objects, and art direction.
- Physical product material should be shown clearly enough to carry brand meaning, not reduced to a decorative cutout.
- Fashion/editorial photography may make technical hardware culturally relevant when the product remains visible and purchasable.
- Mahiro does not require one consistent composition family across every campaign; coherent identity can come from deeper graphic/material ownership.

### Allowed scope

- Use both as evidence that mahirocoko-ui package chrome should stay adaptable around project-owned expressive assets.
- Add product-media, campaign-media, and varied-content stress contexts to future recipe/preview evaluation when a real project needs them.
- Let project recipes own illustration, photography, product material, and campaign typography.

### Not allowed

- Do not package Teenage Engineering's custom type, illustration, directory navigation, or orange accent.
- Do not package Nothing's dot matrix, yellow campaign field, frosted nav/card, transparent hardware grammar, or fashion imagery.
- Do not infer a universal preference for maximalism, glass, fashion photography, or unconventional navigation.

Revisit when: a Mahiro hardware/commerce project needs a matched graphic-world versus material-campaign comparison.

## C-2026-07-16-03 — Financial trust

Evidence: `O-S03-01` Stripe, `O-S04-01` Wise  
Surface job: enterprise financial infrastructure versus personal international money

### Mahiro verdict

**Split by role** rather than choose one universal financial direction.

- Stripe's infrastructure grid, quantified scale, customer breadth, and spatial brand layer fit enterprise/platform trust.
- Wise's factual consumer scope, expressive display type, bright actions, and product/lifestyle story fit personal finance.

### Observable preference

- Visual trust should follow the audience's uncertainty and decision, not a category palette.
- Enterprise trust may emphasize breadth, system structure, integrations, support, and recognizable business evidence.
- Personal financial trust may be bolder and more human when concrete scope, fees/actions, and product context stay explicit.

### Allowed scope

- Use separate enterprise and consumer preview/recipe questions when a project actually serves both.
- Evaluate whether semantic roles support institutional density and expressive consumer action without changing component meaning.

### Not allowed

- Do not create a universal `finance` visual profile.
- Do not copy Stripe's fiber field/grid or Wise's green/display/globe language.
- Do not assume enterprise means muted or consumer means playful without product evidence.

Revisit when: one Mahiro product must support both enterprise and consumer financial surfaces with the same component system.

## C-2026-07-16-04 — Docs / Theme Editor restraint correction

Evidence offered: `O-S10-01` Pentagram, `O-S09-01` Are.na, `O-S08-01` Dropbox  
Surface job intended: mahirocoko-ui Docs / Theme Editor

### Mahiro verdict

**Comparison set rejected for this job.** Mahiro named the relevant reference family instead:

- Fumadocs
- Intent UI
- Ant Design
- shadcn/ui
- Panda CSS

### Correction

The offered marketing/portfolio/product surfaces can teach general restraint, proof, or neutral-host relationships, but they are not the correct primary evidence for a design-system documentation and token-authoring surface.

### Durable implication

- Keep the current Visual Language Atlas for broad taste vocabulary and project briefs.
- Create a separate **Design System Surface Atlas** for docs IA, component examples, token/theme authoring, code/content relationships, search/navigation, and specimen quality.
- Do not infer mahirocoko-ui Docs/Theme Editor direction from Pentagram, Are.na, or Dropbox merely because they demonstrate restraint.

Revisit when: the five named design-system references have been inspected at matched docs/theme/specimen surfaces.

## C-2026-07-16-05 — Human warmth

Evidence: `O-S12-01` Little by Little, `O-S13-02` Glossier  
Surface job: supportive recurring product versus lifestyle commerce

### Mahiro verdict

Mahiro likes both approaches when used for the right job:

- Little by Little: a character and central card guide a repeatable daily flow; natural Thai copy makes the support feel written for Thai readers.
- Glossier: real people, real places, and visible product use make commerce feel close to ordinary life.
- In both, navigation and controls stay visually simple enough that the character, copy, photography, and product remain primary.

### Allowed scope

- Use a recurring companion/object to guide flows only when the product actually has a repeatable ritual or supportive relationship.
- Use real-life photography when context helps users imagine the product in their own life.
- Write Thai copy as Thai, then tune hierarchy and line breaks for Thai rather than translating an English composition.
- Keep shared controls clear and comparatively quiet around expressive project-owned media.

### Not allowed

- Do not make every product friendly through mascots, rounded cards, clouds, or lifestyle photography.
- Do not copy Little by Little's character/world or Glossier's campaign/product imagery.
- Do not call generic translated copy `Thai-first`.
- Do not interpret quiet controls as permission for weak contrast or unclear affordances.

## C-2026-07-16-06 — First-glance exploration

Evidence: `O-S15-02` Vitsœ, `O-S16-01` Gumroad, `O-S17-01` Lusion, `O-S18-01` Observable  
Question: which current surface makes Mahiro want to continue exploring before considering mahirocoko-ui fit?

### Mahiro verdict

**Gumroad** was the clear first-glance choice.

Mahiro selected all four concrete reasons:

- the promise `Go from 0 to $1` explains the page quickly;
- pink coin/`G` objects create an immediate brand memory;
- `Start selling` and marketplace search make the available actions obvious;
- large type, bright color, and floating illustrations keep the page playful rather than corporate.

### Observable preference

The useful relationship is not `post-brutalist` by itself. Mahiro responds to a page that combines:

```text
fast product meaning
+ memorable original brand object
+ obvious action choices
+ visible playfulness
```

### Allowed scope

- Use this relationship when a Mahiro personal product needs first-visit activation or a memorable launch surface.
- Test whether the proposition, signature object, and primary/secondary actions are understood in the first viewport.
- Keep playfulness tied to product meaning rather than adding decoration after the hierarchy is complete.

### Not allowed

- Do not copy Gumroad's coin character, pink/black palette, wordmark, borders, marketplace search, or creator-commerce anatomy.
- Do not infer that Mahiro prefers every neo/post-brutalist page.
- Do not sacrifice product proof, mobile fit, accessibility, or action clarity for a loud first impression.

## C-2026-07-16-07 — Dense information without confusion

Evidence: `O-S14-02` GOV.UK, `O-S19-03` Airbnb Tokyo search  
Question: which information-heavy surface feels easier for Mahiro to follow?

### Mahiro verdict

**Airbnb** felt clearer despite carrying more simultaneous information.

Mahiro selected three reasons:

- large listing images separate options and make scanning/memory easier;
- important filters remain close to the result set;
- listing and map regions are visibly separated instead of mixing all information into one stream.

Mahiro did not select the map/price relationship itself as the reason, so do not overgeneralize this into a preference for maps.

### Observable preference

For dense comparison surfaces, Mahiro values:

```text
visual anchors that separate items
+ controls near the information they change
+ strong spatial ownership between information types
```

This may be more legible to him than a mostly textual hierarchy, even when the textual surface contains fewer total elements.

### Allowed scope

- In dense app/Theme Editor/docs contexts, use recognizable preview objects or state examples to separate groups when text alone becomes hard to scan.
- Keep filters and controls next to their result/preview ownership.
- Separate authoring, preview, diagnostics, and navigation regions visibly.

### Not allowed

- Do not add maps, large photos, cards, or split panes without a real comparison/spatial job.
- Do not copy Airbnb's search pills, listing cards, bottom sheet, bottom navigation, or marketplace behavior.
- Do not infer that GOV.UK's task-first model is generally worse; the verdict is a personal clarity preference in this matched comparison.
