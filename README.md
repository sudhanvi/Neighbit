# Neighbit

Neighbit is a residential-community operations platform. It brings everyday society services into one place: resident accounts, complaints, visitor management, notices, local listings and orders, elections, and society administration.

> **Project status:** active development. The hardening branch adds API authentication and authorisation checks and a CI quality gate. It is not yet approved for production use. See [the production hardening audit](docs/production-hardening-audit.md) for known launch blockers.

## Product and technology

- **Framework:** Next.js 15, React 18, TypeScript
- **UI:** Tailwind CSS and Radix UI components
- **Identity and data:** Firebase Authentication, Cloud Firestore, Firebase Admin SDK
- **AI workflows:** Genkit with Google AI (where enabled)
- **Hosting target:** Firebase App Hosting

## Requirements

- Node.js 20.x
- npm 10 or a compatible npm version
- A Firebase project with Authentication and Cloud Firestore enabled
- Git

Use the Node version in CI for the closest local match.

## Quick start

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/sudhanvi/Neighbit.git
   cd Neighbit
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env.local
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

3. Add the Firebase web configuration and server-side Admin SDK configuration described below. Do not commit `.env.local`.

4. Install the exact dependency versions from the lockfile:

   ```bash
   npm ci
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open [http://localhost:9002](http://localhost:9002).

For a production-mode local check:

```bash
npm run build
npm start
```

The production server uses the default Next.js port unless `PORT` is set.

## Environment configuration

Start with [`.env.example`](.env.example). Configure only the values needed for the features you are running.

### Firebase Web SDK

These values are used by the browser Firebase client:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_API_KEY` | Firebase web API key |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN` | Firebase Auth domain |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID` | Firebase project ID |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` | Firebase Storage bucket |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `NEXT_PUBLIC_FIREBASE_APP_ID` | Firebase web app ID |

Enable the sign-in providers used by the application in Firebase Console. Create the Firestore database in the intended region.

### Firebase Admin SDK (server only)

The server accepts a service-account configuration through:

- `FIREBASE_PROJECT_ID`
- `FIREBASE_CLIENT_EMAIL`
- `FIREBASE_PRIVATE_KEY`

Keep these values in a local, untracked `.env.local` file for development and in your hosting provider's secret manager for deployed environments. The private key may be stored with escaped newline sequences; never prefix Admin SDK secrets with `NEXT_PUBLIC_`.

On supported Google Cloud/Firebase hosting environments, Application Default Credentials can be used instead of supplying a private key. Grant the runtime service account only the Firebase permissions the application needs.

### AI features

`GOOGLE_API_KEY` is required only for Genkit flows that call Google AI. Do not expose it to the browser.

## Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server on port 9002 |
| `npm run genkit:dev` | Start the Genkit development process |
| `npm run genkit:watch` | Start Genkit with file watching |
| `npm run typecheck` | Run TypeScript without emitting files |
| `npm test` | Run the Jest test suite once |
| `npm run test:watch` | Run Jest in watch mode |
| `npm run test:ci` | Run Jest in CI mode with coverage |
| `npm run build` | Create an optimised Next.js production build |
| `npm start` | Serve the production build |

Run the checks before opening a pull request:

```bash
npm ci
npm run typecheck
npm run test:ci
npm run build
```

The project does not currently define an ESLint script, so do not use `npm run lint` until lint tooling and configuration have been added.

## Repository structure

```text
src/
  app/              Next.js routes, pages, and API route handlers
  components/       Shared UI components
  hooks/            Shared React hooks
  lib/              Firebase clients, API helpers, validation, and utilities
docs/
  production-hardening-audit.md
.github/
  workflows/        GitHub Actions CI workflow
.env.example        Environment variable template
```

## Authentication and data-access expectations

- API requests that access private society data must include a valid Firebase ID token.
- Server-side handlers must derive the acting user, role, and society membership from verified identity/profile data. Do not trust role or society IDs supplied by the browser.
- Self-service registration creates a resident profile; it must not grant administrator or vendor privileges.
- Privileged role assignment requires a trusted administrative provisioning process.
- Order creation does not itself prove payment. Orders remain pending until a verified payment-provider webhook confirms settlement.
- Firestore Security Rules must prevent direct browser writes to privileged fields, including roles, society membership, payment state, financial totals, and visitor approval state.

## CI

GitHub Actions runs on pull requests targeting `master` and pushes to `master`. The workflow installs dependencies with `npm ci`, runs TypeScript checks and Jest, and builds the Next.js application.

A green CI run is necessary but not sufficient for production readiness. It does not replace staging validation, security-rule testing, data migration checks, or payment-provider verification.

## Deployment

The repository is configured for Firebase App Hosting, but this branch intentionally does not deploy automatically. Before enabling a production release:

1. Create separate Firebase projects for development/staging and production.
2. Configure environment variables and secrets in the hosting environment.
3. Verify runtime service-account permissions and Firestore Security Rules.
4. Complete the migration and compatibility work described in the audit.
5. Run end-to-end tests against staging, including authentication and society data isolation.
6. Integrate and verify the payment provider's signed webhook flow.
7. Use a protected, explicitly approved release process.

Never commit service-account JSON, private keys, API tokens, or production data.

## Known limitations and launch blockers

The hardening work is ongoing. Trusted administrator/vendor onboarding, legacy data migration, Firestore rules, payment settlement, remaining API reviews, operational monitoring, backups, and broader automated tests still need attention. The detailed list is maintained in [`docs/production-hardening-audit.md`](docs/production-hardening-audit.md).

## Contributing

1. Create a feature branch from the current development baseline.
2. Keep changes scoped and add tests for behaviour changes.
3. Run the quality checks above.
4. Open a pull request against `master` and include the test results and any migration or configuration notes.
