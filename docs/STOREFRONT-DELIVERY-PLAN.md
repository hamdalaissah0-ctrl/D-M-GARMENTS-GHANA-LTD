# D&M Garments: Website and Storefront Delivery Plan

Prepared 1 December 2026. Status: researched proposal; no production changes made.

## 1. Direction and scope

Improve the existing D&M website and add a secure online store within its current Next.js, TypeScript, Tailwind, shadcn/Base UI and Supabase architecture. Keep Vercel as the current hosting target. A move to Sites is a separate hosting decision, not a prerequisite for improving this repository.

The recommended experience combines two commercial journeys:

| Journey | Suitable products | Customer action | Financial treatment |
|---|---|---|---|
| Shop | Products with approved prices, variants and fulfilment terms | Choose options, add to cart, check out | Pay the server-calculated total through hosted checkout |
| Custom manufacturing | Bulk uniforms, bespoke garments, printing and variable branding | Configure requirements, upload artwork, request quotation | No automatic charge; staff approve a quote before payment |

Products need an explicit sale mode: direct purchase, quotation only, or both. Custom branding must never become an arbitrary free-text surcharge at checkout. Do not invent prices, stock, delivery times, certifications, company history or customer reviews.

## 2. Evidence and limits

Reviewed the live homepage's extracted content, repository tree, homepage, global CSS, header, About page, staff layout, selected server actions, tracking function, Turnstile verification and internal implementation/asset documents. The GitHub connection reports pull access but no push access. Local cloning failed because the execution environment could not resolve github.com; connector-based file reading works.

The README is outdated: it describes staff authentication and admin as unbuilt, while the repository contains staff login, admin orders, customers, categories, products, quotes, messages, settings and staff pages. Internal status notes describe earlier production verification; these are historical claims, not fresh test results. Reconcile documentation against code and deployed database before implementation.

Browser screenshot inspection could not run because native browser control was unavailable. Consequently, this is a source/content audit and design proposal, not a completed visual, accessibility, performance or penetration audit. Pinterest search previews and individual Figma resources were restricted; no claim is made that their visual layouts or asset licenses were inspected.

## 3. Concrete findings to address

| Finding | Evidence | Planned improvement |
|---|---|---|
| About page exposes an internal company-history placeholder | app/(marketing)/about/page.tsx | Publish a complete factual introduction; keep editorial reminders in admin |
| Homepage reads as a manufacturing enquiry site | Hero, process and final CTA describe no-payment enquiries | Introduce distinct Shop and Custom Order entry points without confusing payment expectations |
| Several sections repeat in-house production, flexibility and direct communication | Homepage content and template section composition | Assign each section one purpose and shorten repeated claims |
| Mixed styling foundations make consistency harder | Global OKLCH tokens, legacy template aliases and inline hex colors | Consolidate brand, typography, spacing, surfaces and buttons into shared tokens |
| Service covers use a horizontally overflowing square-card strip | app/page.tsx | Use a readable responsive category grid; retain a scroll variant only where usability is demonstrated |
| Existing navigation has no shop search, cart or customer area | components/layout/site-header.tsx | Add commerce controls with clear mobile behavior and keyboard support |
| Empty testimonial wording exposes implementation concerns | Extracted live homepage | Hide the section until genuine reviews exist; show actual product/workshop evidence instead |
| Some copy makes absolute promises such as no delays | About source | Use precise service descriptions with approved lead times and terms |
| Staff action helper checks authentication but is named requireStaff | lib/actions/orders.ts | Verify active role and per-action authority, backed by RLS; test with future customer accounts |

The final point is a review requirement, not proof of an exploitable vulnerability: current database policies may already deny unauthorized writes.

## 4. Design and reference strategy

Proposed direction: an established Ghanaian garment manufacturer with a clear, product-focused shopping experience. Retain D&M green, use white surfaces and dark readable text, and prioritize real garments, fabric details and workshop photography. Confirm exact green values from the actual logo before finalizing tokens.

Use one consistent sans-serif family, a restrained heading scale, 16px or larger body copy, consistent content widths, generous spacing and predictable image ratios. Prefer crisp edges, subtle borders and short transitions. Avoid ornamental effects that distract from products. Respect reduced-motion settings.

Homepage order: clear headline and Shop/Custom Order choices; product categories; selected purchasable products; concise manufacturing introduction; real workshop/portfolio evidence; custom-order process; useful FAQs; contact CTA; practical footer.

Product pages: breadcrumbs, usable image gallery, title, accurate price or quote label, color/size controls, size chart, quantity, availability, delivery information, garment care and relevant customization choices. Include loading, unavailable, out-of-stock, validation and payment-pending states.

Reference candidates and decisions:

| Source | Intended use | Decision |
|---|---|---|
| https://github.com/shadcn-ui/ui | Buttons, dialogs, sheets, forms, tabs, menus | Reuse the existing compatible Base UI implementation; preserve MIT notices |
| https://github.com/lucide-icons/lucide | Existing icon family | Keep consistent icons; verify applicable license at the selected version |
| https://github.com/vercel/shop | Product discovery, cart and commerce organization | Study selected patterns; it is Shopify-backed, so cloning it wholesale would introduce a different commerce backend |
| https://github.com/vercel/commerce | Historical storefront patterns | Not the new foundation: repository is archived and points to vercel/shop |
| https://github.com/medusajs/nextjs-starter-medusa | Alternative commerce approach | Not selected for this phase; archived starter and a separate commerce backend would require a migration assessment |
| https://www.figma.com/templates/web-design-inspiration/ | Wireframes and layout exploration | Official resource discovered; individual file previews and terms still require review |
| https://www.pinterest.com/search/pins/?q=workwear%20website%20design | Moodboard research | Search attempted; preview unavailable, so no pin is presented as an approved design reference |

Before importing any GitHub component: record repository URL, exact commit, license, attribution, dependencies, security considerations and modifications in docs/ASSET-SOURCES.md. Log newly adopted sources in docs/DECISIONS.md. Inspect downloaded code before executing it. Repository code licenses do not automatically cover demo photos, logos, fonts or brand assets. During implementation, download only selected, reviewed assets rather than importing a full competing application.

## 5. Draft About content

### Made for the people behind your business

D&M Garments Ghana Limited is a garment manufacturing and branding business based in Ghana. We help businesses, schools and organisations create uniforms and branded garments that give their teams a consistent, professional appearance.

Our work includes hospitality uniforms, corporate clothing, workwear and PPE garments, alongside embroidery, DTF and UV printing. By bringing garment production and branding together, we make it easier to discuss your requirements with one team.

From choosing sizes and colours to adding your organisation's identity, we work with you to define the details of your order. For custom projects, our team reviews your requirements and prepares a quotation before production begins.

Visit us at 14 Baatsonaa Highway, or speak with our team about your next order.

Short homepage version: D&M Garments Ghana Limited brings garment manufacturing and branding together for businesses, schools and organisations. Explore our products or talk to our team about uniforms and custom-branded garments made around your requirements.

Editorial checks before publication: verify the current address, listed services and actual production workflow with the CMS/business owner. Keep existing mission and vision unless revised deliberately. Add founding history, team biographies, client logos and manufacturing statistics only when supplied and approved. Do not imply PPE certification through copy or imagery.

## 6. Information architecture

| Area | Proposed routes and behavior |
|---|---|
| Company | /, /about, /services, /industries, /portfolio, /contact, /faq |
| Shop | /shop, /shop/[category], /shop/product/[slug], /search |
| Purchase | /cart, /checkout, /checkout/return, /orders/[secure-reference] |
| Custom | Existing /order plus a quotation basket where multiple custom items are required |
| Customer | /account, /account/orders, /account/orders/[id]; optional after guest checkout is sound |
| Support | Existing /track, size guide, delivery, returns, privacy and terms |
| Staff | Extend existing /admin for variants, stock, purchases, payments, refunds and fulfilment |

Preserve existing catalogue URLs and SEO. Keep /products as the established catalogue until there is an explicit redirect map. Distinguish enquiry tracking from paid-order tracking.

## 7. Technical structure

Keep the current app and create bounded modules for catalogue, cart, pricing, checkout, payments, inventory, fulfilment and notifications. Use server-side functions as the authority for prices and order changes. The browser may store cart intent, but never authoritative totals, payment status or inventory.

Extend the existing product model instead of duplicating the catalogue. Proposed additions: variants/SKUs, variant option values, approved price records, availability mode, inventory movements, stock reservations, carts and cart items, purchase orders and immutable line snapshots, payment attempts, unique payment events, fulfilments, refunds and audit events. Inspect existing tables first and choose names that do not collide with enquiry orders and quotes.

Money uses integer minor units with an explicit currency. Snapshot product description, variant, unit price, taxes, shipping and discounts when the order is placed. Never recalculate historical receipts from a changed live product record.

Separate state dimensions: order status, payment status and fulfilment status. A paid order can still be awaiting production; a cancelled order can still need a refund. Store an audit trail for transitions.

Checkout sequence: validate cart and delivery options on the server; reprice; atomically reserve available stock; create a pending order and payment attempt; initialize hosted payment; receive the signed provider event; verify the transaction and expected amount/currency/reference; atomically mark payment and consume reservation once; queue receipt and fulfilment notifications. Reconcile pending attempts when events are delayed. Handle payment arriving after reservation expiry through a controlled exception/refund workflow, never silent overselling.

Paystack is a candidate, pending confirmation of the D&M merchant account, enabled channels, commercial terms and Ghana checkout requirements. Keep payment integration behind an adapter. Do not store card details or treat the return URL as proof of payment.

## 8. Security requirements and evidence

| Boundary | Required control | Acceptance evidence |
|---|---|---|
| Customer records | RLS by owner; deny anonymous table access; protected guest access | Customer A cannot read/update customer B; guessed order IDs disclose nothing |
| Staff actions | Active profile and permission checks on every action plus RLS | Customer/inactive staff cannot edit products, prices, roles, orders or refunds |
| Prices and stock | Server repricing, bounded quantities, transactional reservation | Tampered price rejected; last-item concurrency does not oversell |
| Payments | Raw-body signature verification, provider verification, unique event/reference constraints | Forged, duplicate, mismatched and out-of-order events cannot double-fulfil |
| Uploads | Private artwork bucket, short-lived signed access, size/type/content inspection, quarantine where needed | Unauthorized access denied; executable/disguised/oversized files rejected |
| Sessions | Secure auth configuration, session expiry, staff MFA, protected recovery | Invalid/revoked sessions fail; staff/customer privileges stay separate |
| Public endpoints | Server schemas, rate limits, trusted proxy IP handling, bot controls | Abuse limits verified without blocking normal purchase flows |
| Browser | Escaped content, safe JSON-LD serialization, suitable CSP/security headers, origin/CSRF controls | Injection attempts and unauthorized cross-origin mutations fail |
| Operations | Secret management, redacted logs, monitored failures, tested backups | Restore drill succeeds; logs contain no secrets or sensitive artwork links |

Keep Supabase service-role and payment secrets server-only. Browser-visible configuration must contain only intentionally public values. Check anonymous RPC grants, SECURITY DEFINER functions, role escalation paths and storage policies. Historical security PASS labels are not a substitute for regression tests after customer accounts and payments are added.

## 9. Execution phases and completion gates

| Phase | Deliverables | Completion gate |
|---|---|---|
| 0 — Access and baseline | Confirm branch/head and write access; fresh checkout; reconcile docs; map deployed config; baseline screenshots/tests; verify backup coverage and restore path | Known recoverable baseline; no unreviewed migrations |
| 1 — Commercial rules and structure | Product sale modes, initial SKU set, prices, inventory model, custom quote flow, delivery/returns/tax rules, provider decision | No ambiguous Buy button, invented policy or unclear fulfilment promise |
| 2 — Design foundation | Reference register, mobile/desktop layouts, green palette, typography, spacing, forms, image rules, component states | Coherent homepage, category and product examples with keyboard/mobile behavior defined |
| 3 — Website polish and About | Shared header/footer, revised homepage, complete About copy, category presentation, contact and trust content | Responsive visual review; real imagery; no public editorial placeholders |
| 4 — Catalogue and cart | Variants, stock modes, search/filter/sort, product details, cart persistence and custom quotation basket | Multiple sizes/colors and unavailable items behave correctly; legacy URLs remain usable |
| 5 — Commerce database and security | Additive migrations, RLS, permissions, pricing service, inventory reservations, immutable order records | Authorization and stock concurrency tests pass; existing enquiries still work |
| 6 — Checkout and payments | Hosted test checkout, signature verification, reconciliation, receipts, pending/failure states | Successful, failed, abandoned, duplicate and late payment cases pass without double fulfilment |
| 7 — Staff operations | Purchase dashboard, pick/production queue, fulfilment, authorized refunds, inventory history, notification retries | Staff can run an order end to end; every financial action is auditable |
| 8 — Launch QA and release | Accessibility/mobile QA, SEO/redirects, measured performance, integration tests, backup/restore check, deployment plan | All critical gates below pass; rollback is documented |
| 9 — Stabilisation | Monitor payment reconciliation, checkout errors, search behavior and customer support issues | Resolve observed defects before adding wishlists, loyalty or other optional features |

Dependencies: phases 0–2 establish the foundation; phase 3 can launch as the website improvement; paid commerce waits for phases 4–8. Work phase by phase with a small reviewable diff and an evidence-based handoff after each substantial change. No time estimate is committed until the baseline and commercial rules are known.

## 10. Critical launch tests

Test 360px mobile through desktop, keyboard navigation, visible focus, screen-reader labels, product image fallback, reduced motion and empty/loading/error states. Target WCAG 2.2 AA and good Core Web Vitals; measure rather than promise scores.

Run type/build checks and existing Playwright regressions, then add meaningful integration tests for server pricing, role boundaries, RLS, concurrent stock, checkout retries and payment event replay. Use provider sandbox and Turnstile test keys only in isolated test environments. Validate real phone/WhatsApp/contact routes without placing live orders or sending unsolicited customer messages.

No live paid launch until delivery charges, fulfilment commitments, refund process, payment account and support contact are approved; inventory and payment tests pass; customer data is protected; existing enquiry submissions still work; and an operational rollback/restore path exists.

## 11. Access setup and outstanding business decisions

Repository access: open https://github.com/settings/installations under the repository-owning GitHub account. Configure the GitHub App used by ChatGPT/Codex, include D-M-GARMENTS-GHANA-LTD under selected repositories, save, and complete any requested authorization. Review the app's requested permissions; selecting a repository does not itself add write capabilities the app does not request. Recheck permissions from this chat afterward. Never paste passwords or access tokens into chat. Write access to code is separate from permission to manage GitHub secrets, Vercel and Supabase.

Business decisions needed before commerce implementation: initial buyable products and prices; ready-stock versus made-to-order behavior; whether custom jobs require deposits; delivery locations/charges and pickup; returns/exchanges for standard versus customized goods; payment provider/account; taxes and invoicing; staff roles. These decisions do not block source review, design planning or the About draft.

## 12. Sources

Repository: https://github.com/hamdalaissah0-ctrl/D-M-GARMENTS-GHANA-LTD (main; files reviewed through the GitHub connector on 1 December 2026).

Current site: https://d-m-garments-ghana-ltd.vercel.app/

GitHub access: https://docs.github.com/en/apps/using-github-apps/installing-a-github-app-from-a-third-party and https://docs.github.com/en/enterprise-cloud@latest/apps/using-github-apps/reviewing-and-modifying-installed-github-apps

UI source: https://github.com/shadcn-ui/ui

Commerce source comparison: https://github.com/vercel/shop and https://github.com/vercel/commerce

Figma resources: https://www.figma.com/templates/ and https://help.figma.com/hc/en-us/articles/360038510693-Guide-to-the-Figma-Community

Database authorization: https://supabase.com/docs/guides/database/postgres/row-level-security

Transaction design: https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html

Payments: https://paystack.com/docs/payments/verify-payments/ and https://paystack.com/docs/payments/webhooks/ — implement against the current signing contract and the actual account configuration, including any documented transition behavior.
