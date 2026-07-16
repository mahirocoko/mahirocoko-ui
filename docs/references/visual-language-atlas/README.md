# Frontend visual language atlas

Status: original pilot and bounded gap-expansion complete  
Frozen: 2026-07-16  
Owner: Mahiro  
Retention: project-private source observations; raw third-party captures remain session-local and uncommitted

## Research question

Build a shared, evidence-backed vocabulary that helps Mahiro:

1. describe a site's visual direction without relying on vague labels such as `modern`, `clean`, or `premium`;
2. give `frontend-design` a product-relative brief with enough positive direction and restraint boundaries;
3. distinguish reusable design-system needs from project-specific taste or trade dress;
4. calibrate what Mahiro likes, rejects, or considers suitable only for a particular surface job.

This atlas does **not** choose mahirocoko-ui's final visual language and does not prove broad market trends. The original 12-site pilot tested whether the vocabulary and observation schema were useful. A later six-source expansion filled explicit gaps for civic utility, quiet product restraint, post-brutalist commerce, WebGL, analytical proof, and marketplace search.

## Separation of concerns

### Visual vocabulary

Names observable relationships and influences: typographic heritage, composition, surface/material treatment, media/proof, motion, density, and mood.

### Taste calibration

Records Mahiro's specific verdict and rationale for a named product job. A liked reference is not a universal rule.

### Design-system translation

Converts repeated evidence into role coverage, preview contexts, acceptance tests, or app-owned recipes. It must not copy palettes, fonts, trade dress, proprietary anatomy, or one site's layout into package defaults.

## Descriptor stack

Do not assign one style label to an entire site. Use this stack:

```text
surface job
+ visual heritage or influence
+ composition and hierarchy
+ typography voice
+ surface/material treatment
+ media and proof mode
+ motion/interaction role
+ density and rhythm
+ brand signature
+ restraint boundary
```

Example:

```text
Industrial editorial commerce
+ modernist grid discipline
+ material-led product proof
+ neutral grotesk with a logo-only condensed accent
+ graphite/ash mechanical surfaces
+ restrained seat/align/lock motion
+ avoid generic luxury minimalism and decorative dashboard anatomy
```

## Pilot corpus contract

```text
corpus_id: visual-language-atlas-pilot-2026-07
research_question: Can a layered vocabulary describe materially different current web surfaces and improve frontend-design prompts without creating a house style?
population_snapshot: 18 included current public surfaces from 19 discovered candidates checked on 2026-07-16
selection_source: deliberate surface-job and ownership diversity, including one Mahiro-approved warm reference
inclusion_exclusion: public current surface; no login required; automated blocks remain limited/inadmissible until browser inspection succeeds
dedupe_key: canonical origin + inspected surface
independence_groups: owner/product family and surface-job group
strata_targets: productivity SaaS, fintech, hardware, retail, community, agency/portfolio, web creation, warm boutique
batch_plan: original three batches of four, followed by one bounded six-source gap-expansion batch
saturation_rule: pilot vocabulary is sufficient only after two meaningfully varied completed batches add no descriptor axis or material correction; this is not market saturation
retention: prose/metadata project-private; raw screenshots and browser state in /tmp only, review or delete by 2026-08-16
```

## Evidence rules

- HTTP success proves reachability, not visual inspection.
- One still does not prove motion, responsive behavior, accessibility, or non-default states.
- Desktop and mobile observations remain separate when their roles differ.
- `not observed`, `unknown`, and `not applicable` are different values.
- Region, locale, consent, experiment, and overlay state must be recorded.
- Raw third-party screenshots, storage, cookies, downloaded bundles, and authenticated surfaces are not committed.
- Source-specific observations stay here. Only repeated conditional judgment may later become a skill-promotion candidate.

## Pilot files

- [`visual-vocabulary.md`](visual-vocabulary.md) — terminology and misuse boundaries
- [`plain-language-guide.th.md`](plain-language-guide.th.md) — คู่มือภาษาไทยแบบดูแล้วเรียกแนวได้ตรงขึ้น
- [`schema.md`](schema.md) — stable observation and calibration fields
- [`corpus.json`](corpus.json) — frozen source inventory and transport ledger
- [`prompt-grammar.md`](prompt-grammar.md) — language for briefing `frontend-design`
- [`token-translation-matrix.md`](token-translation-matrix.md) — allowed design-system translations
- [`taste-calibration.md`](taste-calibration.md) — Mahiro review protocol
- [`synthesis.md`](synthesis.md) — pilot findings, limits, and calibration set
- [`frontend-design-promotion-proposal.md`](frontend-design-promotion-proposal.md) — scoped candidates for the canonical skill; no skill edits yet
- `observations/` — bounded live-inspection batches

## Promotion boundary

Atlas completion never edits `frontend-design` automatically. A promotion candidate needs repeated support across independent groups, disclosed counterexamples, conditional wording, and Mahiro's explicit approval.
