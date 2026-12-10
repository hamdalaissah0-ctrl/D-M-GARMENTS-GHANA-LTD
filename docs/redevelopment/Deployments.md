# Deployment history

| Phase | Environment | Evidence |
| --- | --- | --- |
| Recovery baseline | Production | Commit 61ffa62011a78e1cddec09e040ff7ad84599d372, deployment dpl_8ScYdaCYRYxNaxg7eFhYUaqtsSow. Verify alias before rollback. |
| Initial reviewed website | Preview | fea89a4, dpl_HTHyBQHc1vn844Gv4AkHPKQEvD7Q, READY |
| Request storefront | Preview | 17ebed3, dpl_3QVUpnkrqC7RMSZhRhyp9PLyTvN3, READY. Catalogue, checkout and customer desk returned the expected HTML. |
| Transactional backend | Preview | fa37569, dpl_CnPtKMMdAcjxCiyPykq2n1XcNqpD, READY |
| Hosted backend validation | Supabase staging xgeaktesyxndisabppkv | 17 schema migrations and three Edge functions, plus isolated request and role tests. No production contacts or notification credentials used. |

Restore the previous Vercel deployment to undo the web rollout. The previous submit-order function remains available from the baseline Git revision; redeploy that version first if reverting the intake service. New database functions are additive and can remain during a web rollback. Retain the previous restrictive permissions when restoring application behavior. Never reset the production project to roll back the website.

On 10 December the production database accepted the profile-authority guard, restricted RPC grants, quotation transactions and atomic request-artwork functions after staging verification. Production submit-order advanced from version 7 to 8. All five files in the previous deployed function matched the fea89a4 Git revision before replacement. The production Edge deployment uses the configured live Turnstile secret.

The final application candidate b5e958e reached READY as dpl_DxJRKQnXggm19rkx5jCSn8AdUsiB. The development branch preview points to the separate D&M staging backend and the staging challenge site key. Only published categories, garments and associated catalogue photography records were copied from the public catalogue. The main branch retains its production configuration. Production release tracking continues in GitHub PR #1 and its associated Vercel deployment.
