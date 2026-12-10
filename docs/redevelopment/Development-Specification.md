
## 01 · The workshop order platform

### Commercial scope

The buyer chooses garments, quantities, sizes and branding, submits contact information and receives a reference. D&M follows up to agree production, price and fulfilment. Online payment is deferred by the owner. Do not create price lists, delivery promises, inventory or merchant credentials to populate the storefront.

### Release surfaces

Maintain the corporate website, service galleries, searchable garment catalogue, multi-item request list, checkout, customer desk and staff workspace. Keep existing product, order and tracking links intact. Preserve request references, customer identifiers and private artwork paths.

### Ownership and evidence

GitHub PR #1 tracks the website-foundation branch. Vercel builds the web application; Supabase deploys SQL and Edge functions separately. The Dec 3 management inspection identified three staff profiles, five published categories, two active garments and zero customers or requests at that checkpoint. Recheck counts at release.

### Navigation through the specification

Pages 2–5 set design, workflow, security and release rules. Pages 6–42 cover every application page. Pages 43–48 cover the database. Pages 49–50 list the component inventory and consumers. Acceptance exercises describe what must be tested; use the testing report for executed outcomes.


## 02 · Desktop and mobile design

### Workshop identity

Use approved D&M photography and the workshop logo. Distinguish a garment catalogue shot from a sample of branding technique. Let texture, embroidery and fit carry the visual identity. Do not present a planning illustration as work delivered to a customer.

### Type and colour

Retain Inter and the green identity defined in app/globals.css. Use a 16px reading size, 14px secondary labels, 24–36px section headings and a responsive hero heading. Use evergreen for primary actions, near-white for surfaces and dark neutral text. Show statuses in words as well as colour.

### Grid and imagery

At 360–430px use stacked details and 16–20px gutters. The catalogue becomes two columns when names and photos fit, then three columns on desktop. Preserve a 4:5 editorial garment crop; use the full aspect ratio in opened galleries. For missing photos keep a meaningful text link.

### Forms and navigation

Keep input labels visible after typing, reserve space for validation messages and expose each control to keyboard navigation. Confirm menu state, Escape handling and visible focus. Return focus to the initiating control after closing a dialog. Announce submission status without replacing unsaved fields.

### Motion and accessibility

Keep text visible before JavaScript loads. Respect reduced motion, stop video on dismissal and avoid animation that delays order entry. Test names that wrap, long quantities, 200% text zoom and mobile keyboard opening.


## 03 · Order and follow-up sequence

### Catalogue to checkout

Read only active products in published categories. Route by both category and garment slug. Keep selected identifiers, display names and bounded whole quantities in tab storage. On checkout populate editable manufacturing request lines. Keep contact information and files out of browser list storage.

### Validated submission

Require customer contact details, a valid Cloudflare challenge and server-side quantity limits. Use a distinct request key per new enquiry. Replays return the original order reference. Attachments belong to the same request key and must exist in the private bucket before acknowledgement.

### Staff action

The workshop inbox groups new requests by reference. An active staff member reviews garment snapshots, assigns responsibility, records communications and sets a follow-up. Staff create a draft quotation only after review. The quote and lines persist together; acceptance and linked order approval commit together.

### Customer communication

The guest enters reference and phone to view customer-safe progress. Return dates, number of items and public history. Restrict operator notes, file links and communication logs to staff. Treat staff notification delivery separately from durable intake.


## 04 · Security and data preservation

### Identity boundary

Server actions must verify current staff or admin authority when writing. A session alone does not grant workshop privileges. Prevent users from updating their own access level or reactivating themselves through profile edits. Keep service-role operations outside the public client.

### Procedure grants

Public users submit via verified Edge functions. Scope the underlying order, contact, tracking and rate-limit procedures to the service role. Keep quotation functions under invoker permissions with active staff checks. Recheck grants and RLS after migrations against the deployed project.

### Existing records

Retain order and customer IDs, reference numbers, line snapshots and private upload paths. Use additive schema changes and stable legacy routes. Compare pre- and post-release counts with a release timestamp. Investigate normal intervening writes before declaring a migration discrepancy.

### Sensitive information

Exclude passwords, verification tokens, private file links, staff credentials and customer phone numbers from release notes and analytics. Store any operational backup outside public or source-controlled storage. Test restoration in an isolated backend.


## 05 · Testing and release control

### Preview first

Publish the candidate commit to a protected Vercel preview. Install migrations in dependency order on the separate D&M staging project. Exercise its own Edge deployment. Use synthetic staging customers and isolated contact details; keep SMS credentials absent there.

### Verification matrix

Run the production build, TypeScript, lint, database regression and desktop/mobile browser journeys. Distinguish an intercepted form response from a hosted submission. Verify order creation, idempotency, private artwork, contact inbox, guest tracking, staff quotation, authorized edits and denied access individually.

### Promotion and rollback

Record current production deployment, Edge source version, schema history and record counts. Roll out compatible functions before the dependent app. Verify the public alias and staging-to-production configuration differences. Roll back web or Edge independently; retain new orders and reconcile writes before any database restore.

### Operations handover

Keep the decision log, tracker, testing report and deployment history with the source. Record exact commit, deployment identifier, role, environment and observation for each release check. Never report a build or HTTP status as evidence of delivery to a real customer.


## 06 · Workshop homepage

/   |   app/page.tsx

### Purpose and behavior

Present the garment workshop, its capabilities and genuine catalogue photography. Give the catalogue and bespoke request separate actions.

### Implementation boundaries

components/layout/site-footer, components/layout/site-header, components/marketing/content-required, components/marketing/mission-vision-banners, components/marketing/scroll-reveal, components/marketing/section-eyebrow, components/marketing/video-teaser, components/template/AboutSectionOne, components/template/AboutSectionTwo, components/template/Features, components/template/Hero, components/template/Testimonials, components/ui/button, components/ui/card, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile, getPublishedTestimonials, getPublishedCategories, getPublishedVideos.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Open the first published category from the grid. Check that a visitor can reach the quotation form and that an empty testimonials collection leaves no editorial placeholder.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 07 · About the workshop

/about   |   app/(marketing)/about/page.tsx

### Purpose and behavior

Identify the Accra workshop, whom it serves and how buyers discuss requirements with the team. Use verified mission and vision copy.

### Implementation boundaries

components/marketing/map-embed, components/marketing/mission-vision-banners, components/marketing/page-shell, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Check the contact destination, address and image alternatives. Review every production, award and certification claim against supplied company information.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 08 · Manufacturing services

/services   |   app/services/page.tsx

### Purpose and behavior

Explain the production and branding services available. Give a buyer who lacks a product name a route into a custom request.

### Implementation boundaries

components/marketing/content-required, components/marketing/page-shell, components/ui/card, lib/supabase/queries, lib/supabase/server

### Data flow

Direct page operations: createClient, getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Archive a staging service, verify publication filtering, and check a service with no image still has a usable label.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 09 · Industries served

/industries   |   app/industries/page.tsx

### Purpose and behavior

Organise approved garment examples around the needs of schools, businesses and institutions. Connect examples to a clear request action.

### Implementation boundaries

components/marketing/content-required, components/marketing/page-shell, components/ui/card, lib/supabase/queries, lib/supabase/server

### Data flow

Direct page operations: createClient, getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Follow a school buyer's path and a hospitality buyer's path. Check that unpublished sector examples are absent.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 10 · Workshop portfolio

/portfolio   |   app/portfolio/page.tsx

### Purpose and behavior

Display approved project photography and video. Use the gallery and lightbox to expose fabric, finish and branding details.

### Implementation boundaries

components/marketing/content-required, components/marketing/featured-video, components/marketing/page-shell, components/marketing/portfolio-grid, components/marketing/portfolio-tabs, components/marketing/section-eyebrow, components/marketing/video-gallery, lib/supabase/queries, lib/supabase/server

### Data flow

Direct page operations: createClient, getCompanyProfile, getPublishedVideos, getFeaturedVideo.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Open two videos successively, close with Escape, and check playback stops on dismissal. Verify poster and image fallback states.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 11 · Contact D&M

/contact   |   app/(marketing)/contact/page.tsx

### Purpose and behavior

Present configured telephone, email, WhatsApp and workshop location. Send the message to the workshop inbox and acknowledge persistence.

### Implementation boundaries

components/marketing/contact-form, components/marketing/map-embed, components/marketing/page-shell, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Check the visible mobile links. Submit a staging message, find it in the inbox, then repeat with a failed response and verify form values remain.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 12 · Buyer questions

/faq   |   app/(marketing)/faq/page.tsx

### Purpose and behavior

List published questions in editorial order. Keep individual answers accessible by keyboard and touch.

### Implementation boundaries

components/marketing/content-required, components/marketing/page-shell, components/ui/accordion, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile, getPublishedFaqs.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Expand the first and last answers, close them, then archive a staging entry and verify it disappears.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 13 · Service directory

/products   |   app/products/page.tsx

### Purpose and behavior

Retain the legacy public directory and its category URLs. Use real cover photos, readable labels and a responsive grid.

### Implementation boundaries

components/marketing/content-required, components/marketing/page-shell, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile, getPublishedCategories.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Open each published category and check that a visitor can inspect samples and reach quantity, size and contact fields.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 14 · Category and quick order

/products/[category]   |   app/products/[category]/page.tsx

### Purpose and behavior

Pair the category sample gallery with a compact request form. Include the selected size, quantity and branding instructions in the enquiry.

### Implementation boundaries

components/layout/site-footer, components/layout/site-header, components/marketing/sample-gallery, components/order/quick-order-form, lib/supabase/queries

### Data flow

Direct page operations: getCategoryWithGallery, getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Submit a request, replay an ambiguous response with the same key, then start another request. Require a new reference for the second order.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 15 · Garment detail

/products/[category]/[product]   |   app/products/[category]/[product]/page.tsx

### Purpose and behavior

Resolve the garment through its published parent category. Offer a single-garment request and a multi-item list. Display approved options and minimum quantities only.

### Implementation boundaries

components/layout/site-footer, components/layout/site-header, components/marketing/content-required, components/store/basket, components/ui/button, lib/supabase/queries, lib/supabase/server

### Data flow

Direct page operations: createClient, getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Use both entry paths and check the garment name at checkout. Change the parent slug and verify the URL no longer resolves to that product.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 16 · Garment catalogue

/shop   |   app/shop/page.tsx

### Purpose and behavior

Search active garments within published categories, keep search in the URL and page in stable order. Link into the existing product detail route.

### Implementation boundaries

components/layout/site-footer, components/layout/site-header, lib/supabase/queries, lib/supabase/server

### Data flow

Direct page operations: createClient, getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Try an exact name, partial name, zero matches and the final page. Verify the zero-results recovery action and separate load-error response.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 17 · Request list

/cart   |   app/cart/page.tsx

### Purpose and behavior

Keep garment selection and quantity in the current browser tab. Support repeated selection, editing, removal and checkout without storing contact details.

### Implementation boundaries

components/marketing/page-shell, components/store/basket, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Add two products, increase one, reload, then remove each. Verify the link back to the catalogue and checkout after the empty state.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 18 · Request checkout

/checkout   |   app/checkout/page.tsx

### Purpose and behavior

Carry the selected lines into the existing multi-item request form. Collect contact, sizes, branding and artwork. Only clear the list after receipt of a reference.

### Implementation boundaries

components/marketing/page-shell, components/store/basket, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Verify edited quantities at checkout. Submit to staging and compare the saved lines with the displayed confirmation. Interrupt submission and retry.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 19 · Bespoke order

/order   |   app/order/page.tsx

### Purpose and behavior

Allow a buyer to describe a garment from scratch, add multiple lines and upload private reference material. Dates and delivery notes communicate requirements.

### Implementation boundaries

components/layout/site-footer, components/layout/site-header, components/order/order-form, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Submit with and without a file. Reject an oversized reference. Verify an unavailable file rolls back the order, and a repeat submission records one file.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 20 · Legacy tracking link

/track   |   app/track/page.tsx

### Purpose and behavior

Accept a request number and the phone supplied at intake. Show public statuses and timestamps. Preserve the URL for earlier customers.

### Implementation boundaries

components/marketing/page-shell, components/order/track-order-form, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Look up a valid reference with both correct and incorrect phones. Verify the response excludes staff notes, assignment details and artwork links.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 21 · Customer order desk

/account   |   app/account/page.tsx

### Purpose and behavior

Provide individual order lookup without staff credentials. Keep the request timeline readable and give customers a way to contact the workshop.

### Implementation boundaries

components/marketing/page-shell, components/order/track-order-form, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Open in a clean browser session. Check the same reference against both tracking routes and verify a shared device starts with no customer history.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 22 · Privacy notice

/privacy   |   app/privacy/page.tsx

### Purpose and behavior

Describe information captured by enquiry, artwork upload and follow-up. Keep public policy wording aligned with current providers.

### Implementation boundaries

components/marketing/page-shell, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Compare actual collected fields to the notice, validate support links and flag any retention period needing management confirmation.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 23 · Manufacturing request terms

/terms   |   app/terms/page.tsx

### Purpose and behavior

Clarify when an enquiry becomes a commercial agreement. Online submission does not itself establish price, delivery date or workshop acceptance.

### Implementation boundaries

components/marketing/page-shell, lib/supabase/queries

### Data flow

Direct page operations: getCompanyProfile.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Read from the confirmation screen and reconcile wording with the quotation workflow. Flag unsupported production commitments.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 24 · Staff login

/auth/login   |   app/auth/login/page.tsx

### Purpose and behavior

Use Supabase Auth and an active staff profile for workspace access. Retain recovery access for inactive or non-staff sessions.

### Implementation boundaries

components/layout/logo-mark, components/ui/button, components/ui/card, components/ui/input, components/ui/label, lib/actions/auth

### Data flow

The page delegates data loading or interaction to its named components and the enclosing application layout.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Check invalid credentials, protected deep links, inactive staff and a valid staff session. Inspect redirects for loops.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 25 · Request recovery

/auth/forgot-password   |   app/auth/forgot-password/page.tsx

### Purpose and behavior

Return a generic acknowledgement for a reset request. Use the approved deployment origin for the recovery link.

### Implementation boundaries

components/layout/logo-mark, components/ui/button, components/ui/card, components/ui/input, components/ui/label, lib/actions/auth

### Data flow

The page delegates data loading or interaction to its named components and the enclosing application layout.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Compare unknown and fixture addresses, then inspect delivery on an isolated mailbox. Do not disclose whether a staff account exists.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 26 · Confirm recovery

/auth/confirm   |   app/auth/confirm/page.tsx

### Purpose and behavior

Validate recovery token type on explicit action before continuing to the password update screen.

### Implementation boundaries

components/layout/logo-mark, components/ui/button, components/ui/card, lib/supabase/client

### Data flow

Direct page operations: handleConfirm, setPending, setError, createClient.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Test missing, expired and reused tokens. Verify simply opening an email preview does not consume the recovery action.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 27 · Change password

/auth/update-password   |   app/auth/update-password/page.tsx

### Purpose and behavior

Require an appropriate session and matching confirmation. Keep retry and recovery guidance accessible.

### Implementation boundaries

components/layout/logo-mark, components/ui/button, components/ui/card, components/ui/input, components/ui/label, lib/actions/auth, lib/supabase/client

### Data flow

Direct page operations: updatePassword, createClient, getSession, setReady, setLinkError.

### View and recovery

Keep the main action reachable at narrow widths. Preserve field values after recoverable errors, present empty states in plain language and label links by their destination.

### Acceptance exercise

Try mismatched input and an expired link. With an isolated identity verify the new password works and the old password fails.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 28 · Operations dashboard

/admin   |   app/admin/page.tsx

### Purpose and behavior

Present current intake, quotation, production, contact and follow-up counts with paths into the relevant records.

### Implementation boundaries

components/admin/order-status-badge, components/ui/card, lib/order-status, lib/supabase/queries

### Data flow

Direct page operations: getAdminDashboardStats, getRecentOrders.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Reconcile each count with seeded staging rows. Compare empty results with data-loading failures and verify staff-only access.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 29 · Order inbox

/admin/orders   |   app/admin/orders/page.tsx

### Purpose and behavior

Locate a request by reference, customer, status or owner. Preserve identity when filtering and returning from a record.

### Implementation boundaries

components/admin/order-status-badge, components/ui/button, components/ui/card, components/ui/input, lib/order-status, lib/supabase/queries

### Data flow

Direct page operations: getOrdersList.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Search the oldest and newest test requests. Check queries beyond the existing bounded result window and inspect mobile row readability.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 30 · Order workspace

/admin/orders/[id]   |   app/admin/orders/[id]/page.tsx

### Purpose and behavior

Bring garments, private files, owner, status, notes, follow-up and customer contact together under a stable reference.

### Implementation boundaries

components/admin/order-status-badge, components/admin/order-workspace, lib/order-status, lib/supabase/queries

### Data flow

Direct page operations: getOrderDetail, getStaffProfiles, getOrderFileSignedUrl.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Assign a fixture staff member, log a communication, update status and reopen. Confirm the customer timeline excludes internal staff material.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 31 · Customer directory

/admin/customers   |   app/admin/customers/page.tsx

### Purpose and behavior

Help authorized staff find prior buyers and associated requests without automatically merging similar names or phones.

### Implementation boundaries

components/ui/button, components/ui/card, components/ui/input, lib/supabase/queries

### Data flow

Direct page operations: getCustomersList.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Use similar names and alternate phone formats. Check the empty list and reject unauthenticated access.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 32 · Customer history

/admin/customers/[id]   |   app/admin/customers/[id]/page.tsx

### Purpose and behavior

Present a single record's contact facts and linked requests. Keep stable IDs intact through migration.

### Implementation boundaries

components/admin/order-status-badge, components/ui/card, lib/order-status, lib/supabase/queries

### Data flow

Direct page operations: getCustomerDetail.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Open two customers with similar names and ensure each sees the correct linked requests. Test missing-record handling.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 33 · Quotation register

/admin/quotes   |   app/admin/quotes/page.tsx

### Purpose and behavior

List staff-created quotations by reference, manufacturing request and current decision state.

### Implementation boundaries

components/ui/badge, components/ui/card, lib/supabase/server

### Data flow

Direct page operations: createClient.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Open draft and accepted records and trace back to the originating request. Confirm fresh status after a successful update.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 34 · Quotation detail

/admin/quotes/[id]   |   app/admin/quotes/[id]/page.tsx

### Purpose and behavior

Calculate line totals and header totals transactionally. Acceptance also approves the linked order. Preserve the document currency and terms.

### Implementation boundaries

components/admin/quote-status-controls, components/ui/badge, components/ui/card, lib/supabase/queries, lib/supabase/server

### Data flow

Direct page operations: createClient, getCompanyProfile.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Submit an invalid line, verify no partial header, check rounded totals and repeat acceptance. Compare quote status to order status.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 35 · Category editor

/admin/categories   |   app/admin/categories/page.tsx

### Purpose and behavior

Maintain category names, slugs, samples, visibility, order and offered sizes. Require current administrator authority.

### Implementation boundaries

components/admin/category-form-dialog, components/ui/badge, components/ui/card, lib/supabase/server

### Data flow

Direct page operations: createClient.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Publish a fixture, open its public route, archive it and check nested products and sample galleries respect visibility.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 36 · Product manager

/admin/products   |   app/admin/products/page.tsx

### Purpose and behavior

Maintain available garment records and their publication state. Archived garments must remain identifiable on historical order snapshots.

### Implementation boundaries

components/ui/badge, components/ui/button, components/ui/card, lib/supabase/server

### Data flow

Direct page operations: createClient.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Archive a fixture and verify public search and detail visibility. Open an existing request for its earlier name.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 37 · New garment

/admin/products/new   |   app/admin/products/new/page.tsx

### Purpose and behavior

Capture approved product name, slug, category, images and customization options. Do not require invented prices or stock.

### Implementation boundaries

components/admin/product-form, lib/supabase/server

### Data flow

Direct page operations: createClient.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Test missing name and duplicate slug. Publish in a visible category, then inspect search and product detail.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 38 · Garment editor

/admin/products/[id]   |   app/admin/products/[id]/page.tsx

### Purpose and behavior

Edit the stable product ID, retain unaffected properties and refresh public pages after saving.

### Implementation boundaries

components/admin/product-form, lib/supabase/server

### Data flow

Direct page operations: createClient.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Rename a fixture after enquiry submission. Compare old line snapshot with updated public garment details.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 39 · Workshop inbox

/admin/messages   |   app/admin/messages/page.tsx

### Purpose and behavior

Let staff review messages and mark them handled or reopen them, retaining the responsible actor.

### Implementation boundaries

components/admin/contact-message-controls, components/ui/badge, components/ui/card, lib/supabase/queries

### Data flow

Direct page operations: getContactSubmissions.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Handle and reopen a test contact. Verify dashboard counts, persisted actor and active-staff restrictions.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 40 · Content management

/admin/content   |   app/admin/content/page.tsx

### Purpose and behavior

Manage approved FAQs, testimonials, portfolio projects, imagery and video. Keep internal drafts off the public site.

### Implementation boundaries

components/admin/faq-form-dialog, components/admin/portfolio-form-dialog, components/admin/testimonial-form-dialog, components/admin/video-form-dialog, components/ui/badge, components/ui/card, components/ui/tabs, lib/supabase/queries, lib/supabase/server

### Data flow

Direct page operations: getCurrentStaffProfile, createClient.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Publish and archive one fixture per content type. Check ordering, alternatives, video playback and public visibility.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 41 · Company settings

/admin/settings   |   app/admin/settings/page.tsx

### Purpose and behavior

Manage company contact details and other shared public facts under administrator control.

### Implementation boundaries

components/admin/company-settings-form, lib/supabase/queries

### Data flow

Direct page operations: getCurrentStaffProfile, getCompanyProfile.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Change a staging phone or address, verify rendered public contact links, and test a denied non-admin mutation.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 42 · Staff administration

/admin/staff   |   app/admin/staff/page.tsx

### Purpose and behavior

Require an active administrator for invitations, role changes and deactivation. Keep role authority independent of editable self-service details.

### Implementation boundaries

components/admin/invite-staff-dialog, components/admin/staff-row-controls, components/ui/card, lib/supabase/queries, lib/supabase/server

### Data flow

Direct page operations: getCurrentStaffProfile, createClient.

### View and recovery

Keep the selected reference and current status visible. Display failed or denied writes as explicit errors. Refresh related detail and list data following a successful transition.

### Acceptance exercise

Verify a staff member can edit permitted personal fields but cannot change their own authority. Deactivate a fixture and retest actions.

### Required evidence

Record the revision, viewport and environment. Use an isolated fixture for mutations and save only redacted identifiers in the release report. A successful render alone does not certify the workflow.


## 43 · Identity and customers

Separate public company facts, private buyer contact records and staff authority. Keep identity stable through changes to names or contact numbers.

profiles  /  id, full_name, role, phone, avatar_url, active, created_at, updated_at

References: auth.users

company_profile  /  id, company_name, address, phone_primary, phone_secondary, email, whatsapp_number, brand_color_hex, logo_url, business_hours, social_links, footer_text, no_moq, updated_at, updated_by

References: public.profiles

site_settings  /  key, value, updated_at, updated_by

References: public.profiles

customers  /  id, full_name, company_name, email, phone, alternative_phone, whatsapp_phone, location, customer_type, source, notes, created_at, updated_at

customer_contacts  /  id, customer_id, channel, value, is_primary, created_at

References: public.customers

### Deployment check

Verify column defaults, constraints, role grants, RLS and parent-child associations on staging. Compare row counts and stable identifiers before and after the release.


## 44 · Garments and services

Publish catalogue children only under the correct visible parent. Historical enquiry line snapshots retain the selected garment description.

categories  /  id, name, slug, description, image_url, sort_order, status, seo_title, seo_description, created_at, updated_at, available_sizes

category_images  /  id, category_id, storage_path, alt_text, sort_order, created_at

References: public.categories

products  /  id, category_id, name, slug, short_description, description, status, featured, sort_order, minimum_quantity, seo_title, seo_description, created_at, updated_at

References: public.categories

product_images  /  id, product_id, storage_path, alt_text, caption, sort_order, created_at

References: public.products

product_options  /  id, product_id, option_type, label, sort_order, is_active, created_at

References: public.products

product_features  /  id, product_id, label, sort_order

References: public.products

services  /  id, name, slug, description, status, sort_order, seo_title, seo_description, created_at, updated_at

industries  /  id, name, slug, description, image_url, status, sort_order, created_at, updated_at

### Deployment check

Verify column defaults, constraints, role grants, RLS and parent-child associations on staging. Compare row counts and stable identifiers before and after the release.


## 45 · Order lifecycle

Keep each line, file and status event associated with the original request. Files remain private. Restrict staff notes and assignment history to authorized views.

orders  /  id, order_number, idempotency_key, customer_id, status, source, priority, assigned_to, customer_description, preferred_deadline, delivery_location, next_follow_up_at, follow_up_reason, created_at, updated_at

References: public.customers, public.profiles

order_items  /  id, order_id, product_id, product_name_snapshot, product_description_snapshot, quantity, selected_options_snapshot, sort_order

References: public.orders, public.products

order_files  /  id, order_id, storage_path, original_filename, mime_type, size_bytes, checksum, uploaded_at, uploaded_by

References: public.orders, public.profiles

order_notes  /  id, order_id, staff_id, note, created_at

References: public.orders, public.profiles

order_status_history  /  id, order_id, from_status, to_status, changed_by, note, changed_at

References: public.orders, public.profiles

order_assignments  /  id, order_id, assigned_to, assigned_by, note, assigned_at

References: public.orders, public.profiles

### Deployment check

Verify column defaults, constraints, role grants, RLS and parent-child associations on staging. Compare row counts and stable identifiers before and after the release.


## 46 · Quotes and operations

Store a quotation and its monetary lines atomically. Keep communication channels, delivery attempts, role checks and operational audit records accessible only to their intended users.

quotes  /  id, order_id, quote_number, status, subtotal, discount, tax, total, currency, validity_days, notes, created_by, created_at, sent_at, accepted_at

References: public.orders, public.profiles

quote_items  /  id, quote_id, description, quantity, unit_price, line_total, sort_order

References: public.quotes

communications  /  id, order_id, customer_id, staff_id, channel, summary, outcome, next_action, occurred_at, created_at

References: public.orders, public.customers, public.profiles

notification_events  /  id, order_id, channel, recipient, template, payload, status, attempt_count, last_attempt_at, error_message, created_at, contact_submission_id

References: public.orders

audit_logs  /  id, actor_id, action, entity_type, entity_id, old_value, new_value, ip_address, user_agent, created_at

References: public.profiles

rate_limit_events  /  id, bucket_key, created_at

### Deployment check

Verify column defaults, constraints, role grants, RLS and parent-child associations on staging. Compare row counts and stable identifiers before and after the release.


## 47 · Editorial records

Maintain published, draft and archived content in editorial order. Verify parent visibility, image alternatives, media permissions and accessible video playback.

pages  /  id, slug, title, content, status, seo_title, seo_description, created_at, updated_at

faqs  /  id, question, answer, category, sort_order, status, created_at, updated_at

testimonials  /  id, customer_name, company_name, quote, rating, image_url, status, sort_order, created_at

portfolio_projects  /  id, title, industry, services, description, year, featured, status, sort_order, created_at, updated_at

portfolio_images  /  id, portfolio_project_id, storage_path, alt_text, sort_order

References: public.portfolio_projects

portfolio_videos  /  id, title, description, category, video_url, thumbnail_url, duration_seconds, width, height, featured, status, sort_order, created_at, updated_at

### Deployment check

Verify column defaults, constraints, role grants, RLS and parent-child associations on staging. Compare row counts and stable identifiers before and after the release.


## 48 · Search and enquiries

Treat stored editorial capabilities separately from publicly available routes. Validate redirects and keep contact records with their handled status and responsible staff member.

blog_posts  /  id, slug, title, excerpt, content, cover_image_url, author_id, status, published_at, seo_title, seo_description, created_at, updated_at

References: public.profiles

seo_pages  /  id, path, title, meta_description, canonical_url, og_image_url, structured_data, status, created_at, updated_at

redirects  /  id, old_path, new_path, status_code, created_at

contact_submissions  /  id, full_name, email, phone, message, source, handled, handled_by, created_at

References: public.profiles

### Deployment check

Verify column defaults, constraints, role grants, RLS and parent-child associations on staging. Compare row counts and stable identifiers before and after the release.


## 49 · Component register 1

admin/admin-sidebar   /   /admin/layout

admin/admin-topbar   /   /admin/layout

admin/category-form-dialog   /   /admin/categories

admin/company-settings-form   /   /admin/settings

admin/contact-message-controls   /   /admin/messages

admin/create-quote-dialog   /   admin/order-workspace

admin/faq-form-dialog   /   /admin/content

admin/image-upload-field   /   admin/category-form-dialog, admin/company-settings-form

admin/invite-staff-dialog   /   /admin/staff

admin/order-status-badge   /   /admin, /admin/orders

admin/order-workspace   /   /admin/orders/[id]

admin/portfolio-form-dialog   /   /admin/content

admin/product-form   /   /admin/products/[id], /admin/products/new

admin/quote-status-controls   /   /admin/quotes/[id]

admin/staff-row-controls   /   /admin/staff

admin/testimonial-form-dialog   /   /admin/content

admin/video-form-dialog   /   /admin/content

admin/video-upload-field   /   admin/video-form-dialog

layout/logo-mark   /   /auth/confirm, /auth/update-password

layout/site-footer   /   /, /shop

layout/site-header   /   /not-found, /

marketing/contact-form   /   /(marketing)/contact

marketing/content-required   /   /, /industries

marketing/featured-video   /   /portfolio

marketing/map-embed   /   /(marketing)/about, /(marketing)/contact

marketing/mission-vision-banners   /   /, /(marketing)/about

marketing/page-shell   /   /industries, /portfolio

marketing/page-transition   /   /layout

marketing/portfolio-grid   /   /portfolio

marketing/portfolio-tabs   /   /portfolio

marketing/sample-gallery   /   /products/[category]

marketing/scroll-reveal   /   /, marketing/mission-vision-banners

marketing/section-eyebrow   /   /, /portfolio


## 50 · Component register 2

marketing/video-gallery   /   /portfolio

marketing/video-lightbox   /   marketing/featured-video, marketing/video-gallery

marketing/video-teaser   /   /

order/order-form   /   /order, store/basket

order/quick-order-form   /   /products/[category]

order/track-order-form   /   /track, /account

shared/success-mark   /   order/order-form, order/quick-order-form

shared/turnstile-widget   /   marketing/contact-form, order/order-form

store/basket   /   /checkout, /cart

template/AboutSectionOne   /   /

template/AboutSectionTwo   /   /

template/Features   /   /

template/Hero   /   /

template/SectionTitle   /   template/AboutSectionOne, template/Features

template/Testimonials   /   /

ui/accordion   /   /(marketing)/faq

ui/avatar   /   Shared primitive or indirect consumer

ui/badge   /   /admin/categories, /admin/quotes

ui/button   /   /not-found, /

ui/card   /   /, /industries

ui/dialog   /   admin/category-form-dialog, admin/create-quote-dialog

ui/drawer   /   Shared primitive or indirect consumer

ui/dropdown-menu   /   Shared primitive or indirect consumer

ui/form   /   marketing/contact-form, order/order-form

ui/input   /   /auth/update-password, /auth/forgot-password

ui/label   /   /auth/update-password, /auth/forgot-password

ui/select   /   admin/category-form-dialog, admin/faq-form-dialog

ui/separator   /   Shared primitive or indirect consumer

ui/skeleton   /   Shared primitive or indirect consumer

ui/sonner   /   /layout

ui/table   /   Shared primitive or indirect consumer

ui/tabs   /   /admin/content, marketing/portfolio-tabs

ui/textarea   /   admin/category-form-dialog, admin/company-settings-form
