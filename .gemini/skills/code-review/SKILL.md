---
name: code-review
description: >-
  Reviews staged and unstaged code changes against the project's Cypress +
  TypeScript Page Object Model (POM) architecture before committing or pushing
  to Git. Use this skill when the user asks to review changes, check code
  before a git commit/push, or validate architectural compliance.
---

# Pre-Git Architecture Review

Review local changes against the project's POM architecture documented in
[architecture.md](../../docs/architecture.md) before committing or pushing to
Git.

## Review Procedure

### 1. Inspect Pending Changes

Run git status and diff commands to see all modified, added, and untracked
files:

```bash
git status
git diff
git diff --cached
```

### 2. Verify Architectural Boundaries

Check each changed file against its layer's responsibilities:

- **Page Elements (`cypress/src/pages/page-elements/`)**
  - Contains only DOM selector mappings returning `Cypress.Chainable` queries.
  - Must **not** contain `.click()`, `.type()`, `cy.visit()`, or `.should()` assertions.
- **Page Objects (`cypress/src/pages/page-objects/`)**
  - Encapsulates user actions and UI/business assertions.
  - Consumes selectors from its corresponding `*-elements` module rather than calling `cy.get(...)` directly.
- **Page Manager (`cypress/src/pages/PageManager.ts`)**
  - Any newly added Page Object class is instantiated and exposed on `PageManager` (`pages`).
- **Test Specs (`cypress/src/tests/*.cy.ts`)**
  - Interacts with the UI via `pages` methods rather than importing `*-elements` directly or using raw `cy.get(...)` selectors.
  - Uses `cypress/support/api.ts` helpers (`createUserViaApi`, `loginViaApi`, `createProductViaApi`, `seedProductViaApi`, `buildUniqueEmail`) for test data setup instead of duplicating `cy.request()` logic.
- **Support & API Helpers (`cypress/support/api.ts`, `cypress/support/e2e.ts`)**
  - Keeps API helpers typed (`ApiUser`, `ApiProduct`) and generates unique test data to avoid collisions.

### 3. Check Code Hygiene & Debug Leftovers

Scan the diff for issues that should not be committed:

- `it.only`, `describe.only`, `cy.pause()`, or leftover `console.log` statements.
- Hardcoded secrets, tokens, or personal credentials.
- Unintended generated files (e.g., screenshots, videos, or downloads).

### 4. Run Type Check

Validate strict TypeScript compilation across `cypress/**/*.ts` and
`cypress.config.ts`:

```bash
npm run typecheck
```

### 5. Save Review Report

At the end of the review, write the complete structured report (Summary, Findings, and Verification) to a Markdown file inside `cypress/results/` (e.g. `cypress/results/code-review.md`), creating the directory if it does not exist.

## Output Format

Report the review results clearly, classifying each finding using the following severity levels (include file paths and line numbers):

- **🔴 Blocker**: Must be fixed before committing (e.g., architectural violations, type errors, `.only`/`cy.pause()` leftovers, or secret leaks).
- **🟡 Suggestion**: Non-blocking improvements (e.g., extracting duplicated test setup or selectors, readability or maintainability enhancements).
- **🟢 Nitpick**: Minor, optional polish (e.g., naming tweaks, formatting, or small stylistic notes).

Structure the report as:

1. **Summary**: Ready to commit or changes needed.
2. **Findings**: Grouped or tagged with `🔴 Blocker`, `🟡 Suggestion`, and `🟢 Nitpick`, with file paths and line numbers.
3. **Verification**: Exact output/status of `npm run typecheck`.
