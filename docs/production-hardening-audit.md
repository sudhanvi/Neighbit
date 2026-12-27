# Production hardening audit

## Addressed in this branch

- Removed Next.js build flags that skipped TypeScript and lint failures.
- Aligned package metadata with the committed lockfile and added explicit typecheck/test scripts.
- Replaced the old deployment workflow (which targeted the non-default `main` branch, called a missing test script, and deployed directly from CI) with a CI-only quality gate on `master`.
- Added setup documentation, an environment-variable example and initial schema tests.
- Validated Firebase ID tokens and tied initial profile creation to the verified Firebase UID.
- Removed automatic admin elevation from self-service society registration.
- Restricted profile reads/updates to the account owner or same-society administrator.
- Replaced browser-supplied listing price and vendor identity with Firestore values for checkout.
- Changed order state to `PendingPayment`; a payment-provider webhook must confirm settlement.
- Added Zod validation and society scoping to complaints, visitors, listings, elections, financial pools and support tickets.
- Restricted resident complaint reads to the resident's own complaints; administrators can review complaints within their society.
- Avoided returning private society address data from society search.

## Launch blockers still requiring product / infrastructure work

1. **Trusted admin onboarding:** define and implement an invitation or out-of-band bootstrap process for the first society administrator. Self-service profile creation intentionally creates residents only.
2. **Client compatibility/data migration:** the hardened APIs use society-scoped visitor/listing/pool data and `createdAt`; existing records may use legacy root collections or `date`. Migrate old records and update client assumptions before rollout.
3. **Vendor onboarding:** user profiles currently need a trusted way to reach the `vendor` role; do not allow clients to set it themselves.
4. **Payment provider:** integrate a provider such as Razorpay, verify webhook signatures, implement idempotency and refund/reconciliation handling, and only then mark orders paid.
5. **Firestore Rules:** independently deny client writes to role, society membership, payment status, financial totals, visitor approvals, and other privileged fields.
6. **Remaining API review:** analytics still includes hard-coded financial figures; earnings reads legacy `transactions` instead of paid order records; notices need to be moved into society-scoped storage; elections need full nomination/vote permission and audit review; bills/facilities are placeholder data.
7. **Operational readiness:** configure staging and production projects separately, least-privilege service accounts, secrets, rate limits, monitoring/error reporting, audit trail, backups and restore drills.
8. **Tests:** current Jest suite has initial profile-schema validation tests only. Add API authorization, data isolation, payment and staging end-to-end coverage before launch.

## Deployment status

No deployment is performed by this branch. CI validates code only. Production deployment should be a protected, separately approved release workflow after staging sign-off.
