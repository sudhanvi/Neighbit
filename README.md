# Neighbit

Neighbit is a community operations platform for residential societies. It brings resident services, complaint tracking, visitor management, notices, local commerce, and society administration into one application.

## Technology

- Next.js 15 / React 18 / TypeScript
- Firebase Authentication and Cloud Firestore
- Firebase App Hosting
- Genkit with Google AI for complaint categorisation

## Local development

### Requirements

- Node.js 20
- npm (use the committed `package-lock.json`)
- A Firebase project with Authentication and Firestore enabled

### Setup

1. Copy `.env.example` to `.env.local`.
2. Fill in the Firebase client configuration and server-side Admin SDK credentials.
3. Install dependencies with `npm ci`.
4. Start the app with `npm run dev` (port 9002).

### Environment variables

Client-side Firebase values must use the `NEXT_PUBLIC_` prefix. Never put Admin SDK private keys or service-account JSON in a `NEXT_PUBLIC_` variable.

Required client values:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

Server-side values (choose the deployment's supported service-account configuration):

- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY` (store as a secret; newline escaping is supported)
- `GOOGLE_API_KEY` (only required for Genkit AI flows)

## Quality checks

```bash
npm ci
npm run typecheck
npm run lint
npm run test:ci
npm run build
```

## Security and deployment notes

- API routes must authenticate with Firebase ID tokens and apply society-scoped authorisation.
- User roles must be provisioned through a trusted society-administration or invitation process. Client-controlled role fields must never grant administrator access.
- Order creation records an order as `PendingPayment`. Only a verified payment-provider webhook may transition it to paid/completed.
- Configure Firestore Security Rules to prevent clients from modifying privileged fields (role, societyId, payment status, financial totals).
- Deploy only from the protected production branch after CI passes. Store deployment credentials in GitHub Actions secrets or use Workload Identity Federation; never commit credentials.
- Review Firebase App Hosting environment variables and service account permissions before production deployment.

## Known follow-up work

This hardening pass does not replace a full product and data migration review. Before launch, complete payment-provider integration and webhook verification, privileged account invitation/provisioning, Firestore rules review, rate limiting, audit logging, observability, backups/restore drills, and end-to-end tests against a staging Firebase project.
