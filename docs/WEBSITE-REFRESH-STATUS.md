# Website refresh — 2 December 2026

## Prepared implementation

- Complete About narrative, existing workshop image, capabilities and contact links.
- Simplified homepage hero and responsive service grid.
- Hide the homepage testimonial section when no published reviews exist.
- Mobile menu state, Escape handling and current-page semantics.
- Progressive enhancement for section reveals: content visible without JavaScript.
- Reduced-motion-aware animated SVG confirmation after successful API submission.
- Video player resets by video ID, resolving the pre-existing effect/state lint error.
- Standalone noindex mobile/desktop design review at /design-review.html.
- Phased mobile/motion plan, original storefront plan and licensed reference snapshots.
- Next.js and eslint-config-next 16.4.6; direct Zod 4.6.6; matching lockfile.
- Sentry build telemetry and source-map uploads explicitly disabled.

Database changes: none. New animation dependencies: none.

## Validation evidence

- TypeScript: passed.
- Full ESLint: zero errors; five existing unused-parameter warnings in notification stubs.
- Prototype JavaScript: syntax check passed; noindex directive verified.
- Whitespace validation: passed at the initial checkpoint; rerun before source publication.
- Latest local production build: failed with Windows EPERM while creating
  .next/static/chunks/app/admin/content. This is a local filesystem failure,
  not a TypeScript or JSX compiler diagnostic.
- Earlier pre-upgrade Webpack build completed; it does not certify the current patch.
- Browser visual QA: unavailable because native browser control cannot connect.
- Audit after direct dependency patches: 22 findings (15 moderate, six high,
  one critical), including transitive CLI/tooling dependencies. Direct Next.js
  findings were removed; nested Zod versions still need dependency-chain fixes.
- No claim is made that every dependency advisory is reachable in deployed routes.
  Commerce launch remains gated on a separately reviewed security assessment.

## Publishing diagnosis

The connected account had collaborator push access, but the GitHub App installation
did not include D&M. The owner completed app authorization; creating the
codex/website-foundation branch succeeded afterward.

Local GitHub CLI credentials are invalid, so source publication uses the authenticated
GitHub connector. Other project connections are preserved.

## Review scope

Publish a preview from the review branch so the owner can inspect the About page,
homepage and mobile concept before production rollout. The design-review basket
is a local demonstration; it sends no orders, customer details or payments.

The storefront architecture is planned, not implemented as a live payment system.
Prices, delivery rules, inventory model and payment-account decisions are required
before commerce development and its security tests.

## Deployment verification checkpoint

The first review commit (89dcf0bd988a7426bc0d5aafc128ae124fac817f)
built successfully on Vercel Linux and reached READY. The static mobile design
review returned HTTP 200.

The first requests to the homepage/About returned HTTP 500. Runtime logs confirmed
that the preview lacked NEXT_PUBLIC_SUPABASE_ANON_KEY. Its existing production
environment entry was scoped to production only; the public key's target was
extended to preview without changing its value or database permissions. A fresh
deployment is required to apply that configuration.

Protected preview links remain protected. No public protection-bypass link is
distributed. Main production rollout is deferred until the design review and
remaining security/functional checks are complete.
