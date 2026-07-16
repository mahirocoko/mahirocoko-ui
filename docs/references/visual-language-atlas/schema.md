# Atlas schema

Use stable IDs so source inventory, observation attempts, clusters, and Mahiro calibrations can be reconciled without rewriting history.

## Source inventory

```yaml
source_id: S01
name: Linear
requested_url: https://linear.app/
canonical_url: https://linear.app/
surface_job: product-development SaaS conversion
independence_group: productivity-saas
population_disposition: included | excluded
constraints:
  - region
  - consent
transport_state: reachable | automated-blocked | unreachable
surface_currency: current | stale | unknown
```

## Observation attempt

```yaml
observation_id: O-S01-01
source_id: S01
attempt: 1
supersedes: null
captured_at: 2026-07-16T13:00:00+07:00
requested_url: https://linear.app/
resolved_url: https://linear.app/
region: TH
locale: en
overlay_state: none-observed
viewports:
  - 1440x1000
  - 390x844
method:
  - settled-viewport-screenshot
  - visible-DOM-structure
artifact_refs:
  - session-local:/tmp/...
inspection_depth: full | partial | structure-only | none
admissibility: admissible | limited | inadmissible
limitations:
  - motion sampled only at settled state
```

## Visual evidence

```yaml
surface_job: string
anatomy:
  - string
first_proof: string | not-observed | not-applicable
signature_carrier: string | unknown
proof_carrier: string | unknown
responsive_role: string | unknown
motion_role: string | unknown
trust_mode: string | unknown
descriptor_stack:
  heritage: string[]
  composition: string[]
  typography_voice: string[]
  surface_material: string[]
  media_proof: string[]
  interaction_motion: string[]
  density_rhythm: string[]
  brand_mood: string[]
keep: string[]
adapt: string[]
reject: string[]
unknown: string[]
failure_unknown: string[]
```

## Design-system translation

```yaml
repo_targets:
  global_tokens: string[]
  semantic_tokens: string[]
  component_tokens: string[]
  specimen_contexts: string[]
  recipes: string[]
gates:
  accessibility: string[]
  responsive: string[]
  contrast: string[]
  reduced_motion: string[]
translation_status: research-only | candidate | accepted-quality-bar | rejected | superseded
```

## Mahiro taste calibration

```yaml
calibration_id: C-2026-07-16-01
observation_ids:
  - O-S01-01
surface_job: string
verdict: strong-fit | useful-part | neutral | reject-for-job | unproven
liked: string[]
disliked: string[]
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
  allowed: string[]
  not_allowed: string[]
revisit_when: string
```

Taste calibration does not mutate package tokens, APIs, or skill guidance by itself.
