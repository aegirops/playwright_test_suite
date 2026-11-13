# Playwright Test Suite

A Nuxt dashboard application with a Playwright end-to-end test suite built on the Page Object Model (POM). The suite is documented in detail in [e2e/README.md](e2e/README.md).

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

## Quick Start

```bash
npm i                              # Install dependencies (also runs nuxt prepare)
npx playwright install             # Install browsers for Playwright (first run only)
npm run dev                        # Start the app locally on http://localhost:3000
```

## Scripts

| Script                     | Description                                                              |
| -------------------------- | ------------------------------------------------------------------------ |
| `npm run dev`              | Start the Nuxt dev server on port 3000                                   |
| `npm run dev:e2e`          | Start the Nuxt dev server on port 3001 (used by Playwright)              |
| `npm run build`            | Build the application for production                                     |
| `npm run preview`          | Preview the production build                                             |
| `npm run generate`         | Generate a static site                                                   |
| `npm run e2e-playwright`   | Run the Playwright suite on Chromium                                     |
| `npm run lint`             | Lint the project with ESLint                                             |
| `npm run typecheck`        | Run Nuxt/TypeScript type checking                                        |
| `npm run record:interactive` | Open Playwright codegen against `http://localhost:3000`                |
| `npm run record:direct`    | Record a test to `e2e/inbox-record.spec.ts`                              |
| `npm run record:viewport`  | Record with a 1280x720 viewport to `e2e/inbox-record.spec.ts`            |
| `npm run record:mobile`    | Record with the iPhone 13 device profile to `e2e/inbox-record.spec.ts`   |
| `npm run clean`            | Remove `.nuxt`, `dist`, `.output` and the cache in `node_modules`        |

## Running the E2E Tests

Playwright starts the dev server automatically through the `webServer` option in [playwright.config.ts](playwright.config.ts), using `npm run dev:e2e` on `http://localhost:3001`. If a server is already running on that port, it is reused outside of CI.

```bash
npm run e2e-playwright                       # Run all tests on Chromium
npx playwright test e2e/tests/inbox.spec.ts  # Run a single spec file
npx playwright test --ui                     # Open the interactive UI mode
npx playwright show-report                   # Open the last HTML report
```

Playwright is configured for Chromium, Firefox and WebKit, but the `e2e-playwright` script only runs Chromium. To run every browser, use `npx playwright test`.

## Project Structure

```
app/          Nuxt application (pages, components, layouts, composables)
server/api/   Mock API routes (customers, mails, members, notifications)
e2e/
├── pages/    Page Object classes (BasePage, HomePage, InboxPage, ...)
├── tests/    Playwright specs
└── README.md Test suite architecture and conventions
playwright.config.ts
```

## CI

On CI (when the `CI` environment variable is set), the suite:

- Fails if `test.only` is left in the code
- Retries failed tests twice
- Runs with a single worker

## Troubleshooting

- **Port already in use:** stop the process using port 3000 or 3001, or change the port in `package.json` and `playwright.config.ts`.
- **Browser not found:** run `npx playwright install`.
- **Stale Nuxt build artifacts:** run `npm run clean` and then `npm i`.
