# Playwright Test Suite

A Nuxt dashboard application with a Playwright end-to-end test suite built on the Page Object Model (POM). The suite is documented in detail in [e2e/README.md](e2e/README.md).

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

## Quick Start

```bash
npm i                      # Install dependencies (also runs nuxt prepare)
npx playwright install     # Install browsers for Playwright (first run only)
npm run dev                # Start the app on http://localhost:3001
npm test                   # Run the Playwright tests
```

## Scripts

| Script             | Description                                                    |
| ------------------ | -------------------------------------------------------------- |
| `npm run dev`      | Start the Nuxt dev server on http://localhost:3001             |
| `npm test`         | Run the Playwright suite on Chromium                           |
| `npm run test:ui`  | Run the suite in Playwright's interactive UI mode              |
| `npm run codegen`  | Open Playwright codegen against http://localhost:3001          |

## Running the E2E Tests

Playwright starts the dev server automatically through the `webServer` option in [playwright.config.ts](playwright.config.ts), using `npm run dev` on `http://localhost:3001`. If a server is already running on that port, it is reused outside of CI.

```bash
npm test                                     # Run all tests on Chromium
npx playwright test e2e/tests/inbox.spec.ts  # Run a single spec file
npm run test:ui                              # Open the interactive UI mode
npx playwright show-report                   # Open the last HTML report
```

Only Chromium is enabled in [playwright.config.ts](playwright.config.ts); uncomment other projects there to test more browsers.

## Project Structure

```
app/            Nuxt application (pages, components, layouts, composables)
server/api/     Mock API routes (customers, mails, members, notifications)
e2e/
├── exploratory/  Exploration notes of the app, used as source specs
├── pages/        Page Object classes (BasePage, HomePage, InboxPage, ...)
├── tests/        Playwright specs
├── seed.spec.ts  Seed test used by the planner and generator agents
└── README.md     Test suite architecture and conventions
specs/          Functional analysis and test plans (see AI Agent Workflow)
.github/agents/ Custom Copilot agents (analyst, planner, generator, healer)
playwright.config.ts
```

## AI Agent Workflow

Four custom agents in [.github/agents/](.github/agents/) chain together, each handing a Markdown file to the next:

```
Markdown specs (e.g. e2e/exploratory/exploratory.md)
   │  playwright-test-analyst
   ▼
specs/functional-analysis.md   (functional mapping, scenarios, Gherkin cases TC-*)
   │  playwright-test-planner   (verifies the cases in the live app)
   ▼
specs/<name>.plan.md
   │  playwright-test-generator (one scenario at a time, seed: e2e/seed.spec.ts)
   ▼
e2e/tests/*.spec.ts
   │  playwright-test-healer    (fixes failing tests)
   ▼
passing tests
```

| Agent                       | Input                                  | Output                           |
| --------------------------- | -------------------------------------- | -------------------------------- |
| `playwright-test-analyst`   | Requirements / exploration Markdown    | `specs/functional-analysis.md`   |
| `playwright-test-planner`   | `functional-analysis.md`, running app  | `specs/<name>.plan.md`           |
| `playwright-test-generator` | One scenario of the plan, seed test    | Spec file in `e2e/tests/`        |
| `playwright-test-healer`    | Failing tests                          | Fixed tests                      |

The app must be running on `http://localhost:3001` (`npm run dev`) when the planner, generator and healer explore it. See [specs/README.md](specs/README.md) for the prompt to give each agent.

## CI

On CI (when the `CI` environment variable is set), the suite:

- Fails if `test.only` is left in the code
- Retries failed tests twice
- Runs with a single worker

## Troubleshooting

- **Port already in use:** stop the process using port 3001, or change the port in `package.json` and `playwright.config.ts`.
- **Browser not found:** run `npx playwright install`.
- **Stale Nuxt build artifacts:** delete `.nuxt` and run `npm i`.
