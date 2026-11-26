# Specs

Test plans and the functional analysis they are built from.

## Agent workflow

```
Markdown specs (e.g. e2e/exploratory/exploratory.md)
   │  playwright-test-analyst
   ▼
specs/functional-analysis.md   (mapping, scenarios, Gherkin cases TC-*)
   │  playwright-test-planner  (reads it, verifies in the live app)
   ▼
specs/<name>.plan.md
   │  playwright-test-generator  (one scenario at a time, seed: e2e/seed.spec.ts)
   ▼
e2e/tests/*.spec.ts
   │  playwright-test-healer
   ▼
passing tests
```

## Prompts

1. Analyst: `Analyze e2e/exploratory/exploratory.md and write specs/functional-analysis.md.`
2. Planner: `Using specs/functional-analysis.md and e2e/seed.spec.ts, produce specs/<name>.plan.md.`
3. Generator: one run per scenario, passing the suite, test name, target file and seed from the plan.
4. Healer: run on any failing test.
