# D&M mobile, motion and storefront execution plan

Updated 2 December 2026. This supplements STOREFRONT-DELIVERY-PLAN.md.

## Outcomes and working boundaries

Deliver a polished company website, a separately reviewable mobile design, and a
storefront that distinguishes purchases from custom manufacturing quotations.
Preserve the current staff dashboard, customer enquiries, uploads and tracking.
Use D&M photography and approved business facts. Do not invent prices, stock,
client endorsements, certifications or production promises.

Design is reviewed in a dedicated tab with About, Storefront and Submission States
screens. Mobile has its own layout decisions and acceptance tests; it shares the
same product data, business rules and brand components as desktop. A separate
mobile database, checkout implementation or duplicated website is not planned.

## 1. Root-cause investigation

### GitHub publication

The connected account had collaborator push permission, but D&M was absent from
the connected GitHub App installations. A personal collaborator invitation does
not add a repository to an app installation. The app returned HTTP 403 when
creating a source tree. Independently, the local GitHub CLI reported an invalid
credential for the repository owner, so local Git could not publish either.

The owner completed the app authorization flow. A successful creation of the
codex/website-foundation branch verified that repository writes became available.
Use the authenticated connector for publishing; do not copy credentials into files
or disconnect the other project.

### Build environment

The initial dependency install hit Windows path/permission errors in the long
workspace path. A shorter checkout in an explicitly writable temporary directory
allowed installation. Next.js could not load native SWC bindings in this runtime,
so Turbopack could not build. A local SWC cache path plus the Webpack build
alternative completed an earlier production build.

Keep the tracked default build command unchanged for Vercel's Linux build.
Webpack is a local verification fallback, not a reason to rewrite deployment
configuration. Rerun after dependency updates; the earlier successful build does
not certify the new dependency state.

### Dependency advisories

The audit found 23 dependency advisories in the original lockfile, including
transitive packages and direct Next.js/Zod findings. Severity counts do not prove
every vulnerable code path is reachable on this website. Prepare a compatible
patch update for Next.js and Zod, align eslint-config-next, refresh compatible
transitive fixes without --force, then rerun the audit and regressions.

Record the final audit separately. Do not claim the website is fully secure from
an npm audit result alone; database authorization and commerce abuse tests are
separate gates.

## 2. Visual direction and review prototype

The review page uses deep forest green, white surfaces, pale green image fields
and a restrained lime accent. Large readable headings and product photography
carry the visual weight. Fine borders, a small card lift and a drawn confirmation
check provide a modern feel. Motion must not obscure product information.

The concept is original D&M composition using existing D&M imagery. It is not a
claim that a restricted Pinterest or Figma resource was visually inspected.
Individual third-party assets require provenance and license review before use.

Prototype controls:
- About us / Storefront / Submission States tabs, with keyboard navigation.
- Mobile 390px / Desktop width controls.
- Reduced-motion demonstration.
- Tap-to-expand capability cards.
- Collection search and category filtering.
- A local preview basket that never sends an order or payment.
- Success, pending and error previews, explicitly marked as demonstrations.

Product image slots are labelled and there are no invented prices. These are
intentional design-review placeholders, not proposed production content.
The prototype has no checkout integration and collects no customer information.

## 3. Mobile screen specification

| Screen | Mobile structure | Critical behavior |
|---|---|---|
| Home | Compact header, clear hero, primary action, service grid, real workshop content | Important content visible without animation or JavaScript |
| About | Single-column editorial introduction, production image, expandable service cards, contact action | Card detail reachable by tap and keyboard; no hover-only content |
| Collection | Search, horizontally contained filter controls, two-column product grid where readable | Whole page never scrolls horizontally; filters have clear selected states |
| Product | Swipeable gallery with buttons, title, price or quote label, options, size guide and quantity | Persistent action only after required options are valid |
| Cart | Item list with size/color, quantity and totals; clear custom quote separation | Browser totals are indicative; server recalculates at checkout |
| Checkout | Short labelled sections for contact, delivery and payment handoff | No keyboard obstruction, lost inputs or duplicated purchase attempts |
| Confirmation | Verified status, reference, next step and support link | Enquiry received and payment verified are different messages |
| Tracking | Clear identity verification and customer-safe order status | No disclosure of internal notes or other customers' information |

Use 360, 390 and 430px as review widths; check 320px and landscape as edge cases.
Use fluid layouts rather than user-agent device detection. Body text stays at
least 16px; primary touch targets at least 44px. Sticky controls include safe-area
padding and must not hide validation messages or the focused field.

Navigation: simple marketing menu before shopping is live. Once commerce exists,
consider a mobile navigation bar for Home, Shop, Enquiries and Account only if it
reduces effort. Do not ship dead Cart or Account icons as decoration.

## 4. Motion and asset register

| Experience | Proposed implementation | Timing / limits | Review decision |
|---|---|---|---|
| Section entry | Existing ScrollReveal, improved with native Web Animations | 420ms; small 16px travel; once per mount | Implement now; content visible without JS |
| About capability card | CSS border emphasis and 2–3px lift; expandable details on tap | 180–220ms; no continuous loop | Demonstrate now; adapt after design review |
| Product card | Gentle image scale on fine pointers; visible action on all devices | 150–220ms; no text movement | Prototype; integrate with real catalogue |
| Submission success | Local SVG circle and check stroke | Roughly 460ms total; single play | Implement after server-confirmed result only |
| Validation failure | Inline explanation, field focus and retained values | No shaking form or decorative celebration | Verify with form regression tests |
| Cart changes | Updated item count and accessible status message | Brief color/opacity emphasis | Prototype; production work in commerce phase |
| Dialog / sheet | Existing Base UI primitives with restrained opacity/transform | 160–240ms; focus trapping and return focus | Use existing components; no competing library |
| Product filter/layout | CSS first; Motion only if real layout animation needs it | No disappearing content; preserve focus | Deferred until filters exist |
| Advanced card lighting | Magic UI Magic Card reference | Desktop fine-pointer enhancement only | Source snapshot downloaded for evaluation |
| Blur/fade | Magic UI Blur Fade reference | Avoid large-area blur on budget phones | Source snapshot downloaded; not installed |
| Complex interactions | Motion LazyMotion and reduced-motion support | Lazy load only if adopted | Candidate; no new animation dependency needed yet |
| Aceternity cards | Free card examples as interaction reference | Inspect exact item terms before copying | Research only; no Pro purchase or code import |

Never use an endless background effect, automatic carousel, flashing border,
parallax or 3D tilt around checkout, payment or form errors. Futuristic styling is
concentrated in the brand presentation and optional card effects.

The native reveal implementation avoids opacity:0 in server-rendered markup.
People disabling JavaScript or requesting reduced motion still see all content.
The motion preference is respected when it changes during an active animation.
The success mark is decorative; the persistent confirmation text conveys status.

## 5. Asset provenance and dependency controls

Magic UI reference source downloaded from source-tree snapshot:
2ef6969696aa8ddea19dbaf9a77536285e318694.

| Snapshot | Upstream blob |
|---|---|
| LICENSE.md | 30efc351ba9c469535dc012930ba6ee30c23f957 |
| blur-fade.tsx | fe7ca1e575afd280907cca70b55186870c368f13 |
| magic-card.tsx | e6d69ca0c8210d30e0d36c439f36f91f99bff443 |

Stored under docs/research-assets/magicui with the MIT notice. The two TSX sources
use .txt extensions because they are reference material, not compiled application
components. Their presence does not install Motion or import the code into D&M.

Before adopting any reference: inspect its imports and behavior; pin the source
revision; preserve license/attribution; adapt to Base UI, Tailwind and existing
tokens; inspect the added bundle cost; test touch, focus, reduced motion and error
states. Code licensing does not grant rights to demo photos or brand logos.

## 6. Phases, deliverables and gates

### Phase A — Recover publication and verification

Deliver app-installation authorization, a source branch, dependency patch updates
and a fresh build. Keep the existing other project connected. Publish source only
after a consistent lockfile and relevant checks are available.

Gate: GitHub accepts the source commit; type checks and production build complete;
dependency audit result is recorded. Any remaining failure has a named cause.

### Phase B — Mobile design review

Deliver the standalone mobile/desktop concept with the three screen tabs. Review
layout hierarchy, image crop, typography, spacing, button placement, card treatment
and animation feel. Keep the prototype outside the application's real purchase
flow and mark it noindex.

Gate: the owner can inspect each concept state and identify requested corrections.
Prototype basket clicks never create customer records or payment attempts.

### Phase C — Website foundation and factual content

Deliver the complete About page, simplified hero, responsive category grid,
navigation semantics, conditional real testimonials and accessible reveals.
Preserve the current enquiry workflow, mission/vision and existing catalogue URLs.

Gate: mobile/desktop checks, content review, navigation and enquiry regressions;
no unsupported delivery promises, fabricated reviews or company-history claims.

### Phase D — Final mobile components and motion

Adapt the reviewed cards, product galleries, buttons, sheets and success feedback
to reusable components. Reuse shared validation and data. Add Motion only for
interactions native CSS and Web Animations do not handle cleanly.

Gate: keyboard focus, touch interactions and reduced motion work. Production forms
show success only after persistence. Invalid requests retain values and show errors.

### Phase E — Commerce rules and schema

Confirm initial products, real prices, stock model, delivery charges, taxes,
returns, deposits and payment account. Extend the existing catalogue with
variants, server price records, inventory movements, reservations, immutable
purchase-line snapshots, payment attempts/events and fulfilments.

Gate: additive migrations are reviewed; RLS denies cross-customer access; staff
actions verify active roles; no invented commercial policies or stock.

### Phase F — Storefront and purchase flow

Deliver search, filters, product options, size guides, cart and hosted checkout.
Keep quotation-only products separate. Server pricing is authoritative and
stock reservations are transactional. A return URL cannot establish payment.

Gate: stale/tampered prices, concurrent last-item orders, repeat clicks, failed
payments, delayed callbacks and duplicate webhooks are tested.

### Phase G — Operations and launch

Deliver staff purchase/fulfilment tools, reconciliation, authorized refunds,
notifications, practical support and recovery instructions. Validate production
configuration, backups and restoration.

Gate: a staff member can process an order end to end; every financial transition
is auditable; preview reviewed; successful deployment verified. Publish only the
verified phase, not unfinished commerce.

## 7. Security and testing matrix

| Risk | Required check |
|---|---|
| Other customer's order | Owner-scoped RLS and negative authorization tests |
| Customer behaving as staff | Active role checks on every server action plus policies |
| Price manipulation | Ignore browser price; reprice approved SKU/options on server |
| Duplicate charge / fulfilment | Unique references and event keys; idempotent transitions |
| Overselling | Atomic reservation/stock mutation and expiry/reconciliation tests |
| Forged provider callback | Validate raw-body signature and verify expected transaction |
| Sensitive artwork leak | Private storage, checked ownership and expiring signed URLs |
| UI-only success | Pending/error/success driven by actual API outcome |
| Animation accessibility | Reduced-motion and no-JS visibility checks |
| Unsafe third-party component | Source review, license pinning, dependency audit and tests |

Run lint, type checks, production build and the existing navigation/catalogue
regressions. Add focused tests for the new role and payment boundaries when those
features are implemented. Use an isolated test configuration for Turnstile and
provider sandbox; never send test orders to real customers.

Measure Core Web Vitals rather than inventing performance scores. Target LCP
within 2.5 seconds, CLS within 0.1 and INP within 200ms at the relevant field-data
percentile. Record device/network conditions for local measurements.

## 8. Review checklist for the owner

1. Is the mobile hero readable and recognizably D&M?
2. Do you prefer the deep-green panels and restrained lime accent?
3. Are the About cards clear when expanded on a phone?
4. Is the collection grid easy to scan?
5. Does the success mark feel polished without delaying the next step?
6. Which real products should be buyable first, and which remain quotation-only?

Visual corrections can be made before commerce schema work. Product prices,
fulfilment and payment rules must be confirmed before activating purchases.

## References consulted

- https://motion.dev/docs/react-accessibility
- https://motion.dev/docs/react-lazy-motion
- https://magicui.design/docs/components/blur-fade
- https://github.com/magicuidesign/magicui
- https://ui.aceternity.com/components/cards-free
- https://github.com/vercel/next.js/releases/tag/v16.4.6
- https://github.com/vercel/next.js/security/advisories
- https://github.com/apps/chatgpt-codex-connector/installations/select_target
