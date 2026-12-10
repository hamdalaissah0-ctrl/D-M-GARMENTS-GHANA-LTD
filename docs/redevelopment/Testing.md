# Release testing

| Scope | Observation |
| --- | --- |
| Prior storefront browser run | 36 passed, two viewport-specific skips on desktop Chromium and emulated Pixel 7. The earlier run included intercepted quick-order retry tests. |
| Layout | 390×844 and 1440×1000 checks found no horizontal overflow on home, shop, cart and account. Local media loading was incomplete in that run. |
| Candidate fa37569 | TypeScript passed. ESLint returned zero errors and five unused-parameter warnings in legacy notification stubs. Vercel preview reached READY. |
| Hosted staging | All 17 tracked migrations applied. Three Edge functions deployed. Cloudflare's official test configuration was used only on the isolated project. |
| Private artwork | Uploaded a fixture PNG, submitted a real staging request and replayed it. Both submissions returned DM-2026-000001. Database assertion found exactly one file for that order. |
| Customer tracking and contact | Correct details returned HTTP 200, mismatched phone returned 404. A staging contact submission returned HTTP 200 and a persisted identifier. |
| Staff role and quotations | A rolled-back hosted staging transaction verified protected role fields, quote line arithmetic and order approval following acceptance. |
| Pre-release counts | Production had 0 customers, 0 requests, 0 order files and 3 staff profiles at the December 10 check. |

Hosted staging customer requests persisted on the staging backend only. Real SMS delivery, live password recovery mail and all authenticated admin screens have not been individually verified by these checks.

The encrypted record-backup format passed a fixture round trip, wrong-key rejection and tamper rejection. The backup reads ordered pages, includes status history and portfolio videos, and writes only an authenticated encrypted archive after verifying it can decrypt. Preserve the encryption secret (DM_BACKUP_KEY when explicitly set, otherwise the service-role credential used for that capture) separately before rotating credentials. File metadata backups do not include private file bytes or Auth users.

## Release candidate b5e958e, 10 December

The optimized build passed. The final Playwright checkout, navigation and forms suite passed 34 tests across desktop and mobile with two intentionally viewport-specific skips. A separate authenticated staging run opened eleven admin routes, navigated mobile Messages and opened the first staged order. A disposable admin profile was removed after this check. An additional mobile checkout submitted four garments to the hosted staging Edge function, received DM-2026-000002 and cleared the list after the acknowledgement. The browser harness supplied Cloudflare's published staging token and forwarded the actual Edge response. The prior protected Vercel preview served its three tested optimized catalogue images successfully. The release dependency lock reported zero production-package advisories in npm audit --omit=dev.
