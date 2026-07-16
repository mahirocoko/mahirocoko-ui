# Batch 04 — civic utility, long-life product, creator commerce, WebGL, data notebooks, marketplace search

Status: completed expansion  
Inspected: 2026-07-16  
Planned/accounted IDs: `S14`, `S15`, `S16`, `S17`, `S18`, `S19`

This batch fills evidence gaps left by the original 12-surface pilot. It expands examples for utilitarian, quiet product restraint, post-brutalist commerce, cinematic/WebGL, data-dense technical proof, and search-heavy marketplace surfaces. It does not change the original scoped saturation claim or establish a complete market taxonomy.

## O-S14-01/02 — GOV.UK

- **URL**: <https://www.gov.uk/>
- **Surface job**: help people find government services and information quickly
- **Attempt history**: the first capture included the full cookie decision; the reviewed `O-S14-02` set explicitly rejected additional cookies and removed the banner
- **What is visibly on screen**: high-contrast blue service/search field, large direct promise, GOV.UK identity, popular-service links, and information categories; no decorative campaign image
- **First useful action**: search appears in the hero because users normally arrive with a task, not to learn the brand story
- **Typography/layout**: proprietary GDS Transport, strong left alignment, large readable type, bounded content width, direct link hierarchy
- **Responsive role**: mobile keeps the same promise/search order and turns menu/search into compact top controls without horizontal overflow
- **Why it works for its job**: the page spends visual emphasis on finding a service, not projecting lifestyle or premium mood
- **Useful for mahirocoko-ui**: evidence for direct labels, strong keyboard/search ownership, error-tolerant task hierarchy, and clear mobile transformation
- **Do not copy**: crown/wordmark, GOV.UK blue, service taxonomy, or public-service appearance as a generic utilitarian skin
- **Plain-language descriptor**: government task page + high-contrast utility + search-first hierarchy + direct service links
- **Artifact hashes**:
  - desktop — `be84c2330ded10f78c125e370556a43b2db1f4329e3e042e44007e08dbd6eebc`
  - mobile — `ce8d11335fc5544b89caad05973794bdab40090ddb6184b22b96f0cb97a5745e`

## O-S15-01/02 — Vitsœ

- **URL/region**: <https://www.vitsoe.com/rw>, deliberately pinned to Rest of World after geo routing
- **Surface job**: explain modular furniture, longevity, reconfiguration, service, and product programmes
- **Attempt history**: first capture included a dimming cookie layer; `O-S15-02` dismissed it and supersedes the visual set
- **What is visibly on screen**: product and lived-in photography, plain black Univers typography, one blue action color, restrained rules, and separate furniture programmes
- **First proof**: the shelving system appears in a real home next to concrete facts—designed in 1960, start small, add to it, reconfigure it, move with it
- **Responsive role**: mobile moves the product image before title/copy, preserving product recognition and readable action hierarchy
- **Why it feels premium**: product history, real material/use, typography, and service language do the work; the page does not depend on luxury whitespace or cinematic effects
- **Useful for mahirocoko-ui**: evidence that quiet surfaces need strong content, real proof, and long-life ownership—not merely fewer cards
- **Do not copy**: Vitsœ wordmark, Univers trade dress, Dieter Rams attribution, product photography, or modernist furniture identity
- **Plain-language descriptor**: quiet modernist product page + lived-in proof + long-life service story + restrained utility chrome
- **Artifact hashes**:
  - desktop — `00339d3e8c2eb5aa4570d45b1705adaaaaa63c62235974b934e9d8cfa32ca29a`
  - mobile — `5008f4ee72065e7853d132fb32fc8a5c64f33da5f5414088c38ca3e93528a8d1`

## O-S16-01 — Gumroad

- **URL**: <https://gumroad.com/>
- **Metadata limitation**: the rendered homepage remained at `/`, while canonical metadata pointed to `/about`; claims are scoped to the rendered surface
- **Surface job**: get creators from an idea to a first online sale while also exposing marketplace search
- **What is visibly on screen**: oversized black headline, hard outlines, flat off-white canvas, black actions, bright pink illustrated coins, marketplace search, and product/shop cards
- **First useful actions**: `Start selling` and `Search marketplace` sit together, serving seller and buyer lanes without a long explanation
- **Responsive role**: mobile keeps the bold headline and two action lanes, with illustrated coins framing rather than blocking the controls
- **Why it is useful post-brutalist evidence**: the hard borders, flat colors, oversized type, and direct UI feel intentionally blunt, but spacing, responsiveness, and conversion remain polished
- **Useful for mahirocoko-ui**: a counterexample showing that direct/outlined UI can have strong personality without imitating browser defaults or breaking affordances
- **Do not copy**: wordmark, pink coin character, black/off-white trade dress, marketplace anatomy, or creator claims
- **Plain-language descriptor**: bold creator commerce + hard outlines + flat high-contrast color + playful brand objects + direct conversion
- **Artifact hashes**:
  - desktop — `c49da1fe826c36957280c3ae19f4aab439250af559491e28d28258308950fb16`
  - mobile — `3801fa39c00104354139bf397aabb7df946fb4a85a5beb356c784effb3ab7441`

## O-S17-01 — Lusion

- **URL**: <https://lusion.co/>
- **Surface job**: position an interactive studio and lead into immersive project work
- **Runtime evidence**: three canvases were present; the page required JS/WebGL and emitted console errors/warnings; inspection used one browser sequentially and verified cleanup afterward
- **What is visibly on screen**: a large rounded 3D viewport filled with glossy blue/black/white modular objects, minimal studio chrome, and an explicit scroll-to-explore invitation
- **Desktop/mobile difference**: desktop lets the WebGL scene dominate the first viewport; mobile restores the full proposition above a tall cropped scene and keeps `Scroll to explore` visible
- **Why it works for its job**: the page demonstrates the studio's 3D capability directly rather than describing it through a static portfolio grid
- **Limitation**: this observation proves settled visual delivery, canvas ownership, and responsive crop—not full interaction quality, frame rate, reduced motion, or fallback behavior
- **Useful for mahirocoko-ui**: mostly a boundary reference; 3D should prove a product capability and must retain message/actions when the canvas is cropped or unavailable
- **Do not copy**: scene, geometry, blue/black palette, WebGL behavior, studio layout, or motion
- **Plain-language descriptor**: interactive studio + real WebGL scene + minimal text chrome + capability demonstrated through the medium itself
- **Artifact hashes**:
  - desktop — `c406f9376e27447b0ff7e9d768df220415f9fd25775309710862bb8c553e86ca`
  - mobile — `b360e929a71dfe4e61ce8ac321eb408bf839a82ca46a1cb210c334aae9b64abc`

## O-S18-01 — Observable Notebooks

- **URL**: <https://observablehq.com/>
- **Surface job**: acquire users for reactive data notebooks through real visualization and code proof
- **What is visibly on screen**: dark analytical grid, large monospace promise, surrounding charts/tables/maps/code, bright cyan release notice, and direct free/docs actions
- **First proof**: multiple real visualization forms and code are visible before a long product explanation
- **Responsive role**: mobile keeps the promise and actions first, then crops two large chart/code specimens side by side rather than shrinking every visualization into unreadable cards
- **Why it is data-dense without becoming a dashboard**: the page uses analytical artifacts as product evidence, while marketing text/actions retain a clear center
- **Useful for mahirocoko-ui**: strong evidence for data/code specimen scale, truthful technical proof, and selective mobile cropping
- **Do not copy**: grid, turquoise, monospace composition, charts, code, notebook product, or community claims
- **Plain-language descriptor**: data-notebook marketing + real charts and code + dense technical proof + clear central conversion path
- **Artifact hashes**:
  - desktop — `c78e8fe7dbe2f9c15105b41da321964291efa9675c40d730f25d44f83ce37865`
  - mobile — `9170dc30095519b7aca149f0aae301f9c8800470d13196781a315a9e5015a13d`

## O-S19-01/02/03 — Airbnb Tokyo search

- **Requested origin**: <https://www.airbnb.com/>
- **Inspected surface**: <https://www.airbnb.com/s/Tokyo--Japan/homes>
- **Attempt history**:
  - root homepage loaded search and footer/inspiration content but no listing proof, so it was insufficient for the marketplace question
  - direct Tokyo search exposed listing/filter/map evidence but included a pricing notice
  - `O-S19-03` dismissed the notice and supersedes the reviewed search set
- **Surface job**: let travelers filter, compare, locate, and save homes
- **What is visibly on screen**: compact search summary, filter chips, listing cards, price/fee status, favorites, and a map with spatial price markers
- **Responsive role**: desktop splits listings and map; mobile puts the map first, turns listings into a draggable sheet, preserves filter chips, and adds persistent bottom navigation
- **Why it matters**: mobile is not a stacked desktop layout—the interaction model changes around one-hand search, map context, and a focused listing
- **Limitations**: region, dates, currency, availability, session, map, and listing content are volatile; captured prices were localized to Thai baht
- **Useful for mahirocoko-ui**: evidence for responsive role changes, filter/search ownership, comparison density, and persistent mobile actions
- **Do not copy**: Airbnb identity, listing/map anatomy, search pills, bottom nav, content, data, or travel marketplace model
- **Plain-language descriptor**: search-heavy travel marketplace + filters + visual listing comparison + map/list split + mobile bottom-sheet transformation
- **Artifact hashes for superseding search set**:
  - desktop — `7e25e901f16f64a9aed247dfa1c40b5f6db3dea5e985442569c9db257fed93a5`
  - mobile — `14016144cab456026838416aba61d4eb0b476d33cff9d173c0a3fb85cffa0cee`

## What Batch 04 clarified

### Function matters more than a style label

GOV.UK, Observable, and Airbnb are all information-dense, but their interfaces organize different decisions: find one public service, inspect a technical capability, or compare places spatially. Calling all three `clean data UI` would hide the actual work.

### Quiet premium needs something valuable to become quiet around

Vitsœ is restrained because the product history, material use, modular behavior, and service promise are strong enough to lead. Removing decoration from weak content would not reproduce the result.

### Post-brutalist does not mean broken

Gumroad's hard borders and blunt type still preserve spacing, clear actions, mobile fit, and conversion. The useful lesson is controlled directness, not visual roughness for its own sake.

### Cinematic/WebGL must demonstrate capability

Lusion makes the scene itself evidence of the studio's work. A 3D scene that does not explain, demonstrate, or deepen the product would only add cost and risk.

### Responsive design may change the interface model

Airbnb's desktop list/map split becomes map + listing sheet + bottom navigation on mobile. Observable selectively crops proof. Vitsœ changes image/copy order. Good responsive work is role preservation, not mechanical stacking.

## Remaining gaps

- No live Batch 04 source was accepted as a pure Bauhaus reference; Vitsœ is better described as modernist industrial product restraint.
- Full authenticated operational dashboards, checkout flows, and long-form news/editorial reading remain outside the corpus.
- Lusion was not a motion/accessibility/performance audit.
