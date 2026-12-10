# Deployment history

| Phase | Environment | Evidence |
| --- | --- | --- |
| Recovery baseline | Production | Commit 61ffa62011a78e1cddec09e040ff7ad84599d372, deployment dpl_8ScYdaCYRYxNaxg7eFhYUaqtsSow. Verify alias before rollback. |
| Initial reviewed website | Preview | fea89a4, dpl_HTHyBQHc1vn844Gv4AkHPKQEvD7Q, READY |
| Request storefront | Preview | 17ebed3, dpl_3QVUpnkrqC7RMSZhRhyp9PLyTvN3, READY. Catalogue, checkout and customer desk returned the expected HTML. |
| Transactional backend | Preview | fa37569, dpl_CnPtKMMdAcjxCiyPykq2n1XcNqpD, READY |
| Hosted backend validation | Supabase staging xgeaktesyxndisabppkv | 17 schema migrations and three Edge functions, plus isolated request and role tests. No production contacts or notification credentials used. |

Restore the previous Vercel deployment to undo the web rollout. The previous submit-order function remains available from the baseline Git revision; redeploy that version first if reverting the intake service. New database functions are additive and can remain during a web rollback. Retain the previous restrictive permissions when restoring application behavior. Never reset the production project to roll back the website.
