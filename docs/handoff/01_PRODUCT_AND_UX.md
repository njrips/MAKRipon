# Product requirements and UX

## Visitor journeys
**Recruiter:** Home → identity → experience → selected projects → CV → contact.  
**Technical reviewer:** Home → case study → architecture/decision → evidence → capabilities → simulation.  
**Explorer:** Home → optional Universe → world overview → district → project/capability → technical detail.

## Functional requirements
- Identity/role visible immediately; CV/contact accessible.
- Experience timeline, project index, case-study pages, capability map, principles, decision archive, articles.
- Search projects, capabilities, technologies, principles, articles, districts.
- Shareable deep links to projects, districts, decisions, labs.
- Optional guided ~5-minute tour; no mandatory onboarding.
- Universe world overview with central Nexus Core and six connected districts.
- Each district has a distinct silhouette/visual identity, purpose, capabilities, project links, principle/decision, and useful action.
- Projects are evidence structures, but each has one canonical content record.
- Three layers: world overview → district → technical deep dive.
- Persistent HTML panel; keyboard/touch/mouse support; exit to conventional navigation.
- Every 3D interaction has an HTML/list equivalent.

## Case study template
1. Context/problem.
2. User's actual role and contribution.
3. Constraints and alternatives.
4. Architecture and rationale.
5. Implementation.
6. Validation/testing.
7. Verified outcomes and evidence.
8. Lessons learned.
9. Related capabilities, technologies, principles, districts.

Prefer four excellent case studies over many shallow cards. Outcomes need source, context, timeframe, and approval.

## Homepage layout
Header with name/mark, nav, CV, contact; hero with role and promise; evidence strip; selected work; capability map; engineering approach (understand → explore → design → build/validate → learn); timeline; NEXUS invitation; footer/contact.

## Routes proposal
`/`, `/about`, `/experience`, `/engineering`, `/projects`, `/projects/[slug]`, `/capabilities`, `/decisions`, `/writing`, `/writing/[slug]`, `/labs`, `/labs/architecture`, `/labs/experimentation`, `/labs/automation`, `/universe`, `/universe/systems`, `/universe/product`, `/universe/commerce`, `/universe/automation`, `/universe/leadership`, `/contact`. Generate routes at build time for static hosting.

## Mobile
Professional site is primary. Universe gets simplified scene/2D map, district selector or bottom sheet, HTML panel, simplified camera controls, vertical simulation layout, large touch targets, and 2D fallback.

## Motion and visual principles
Futuristic but readable; restrained glow, strong typography and hierarchy. No forced intro, audio, scroll hijacking, hover-only controls, mouse-only camera, or continuous idle animation. Respect reduced motion and keep motion nonessential. Accessibility and content clarity outrank atmosphere.
