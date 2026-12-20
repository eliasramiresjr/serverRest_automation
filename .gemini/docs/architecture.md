# Project Architecture

## Overview

`serverest-automation` is an end-to-end (E2E) test automation project for **Front ServeRest** (`https://front.serverest.dev`), built with **Cypress** (`^16.6.0`), **TypeScript** (`^5.7.3`), and **Mochawesome** reporting.

The project follows a layered **Page Object Model (POM)** architecture that separates DOM selectors, page actions/validations, test orchestration, and API-based test data seeding.

---

## Directory Structure

```text
.
├── .gemini/
│   ├── agents/
│   │   └── test-runner.md                  # Subagent configuration for running tests
│   ├── docs/
│   │   └── architecture.md                 # Project architecture documentation
│   └── skills/
│       └── code-review/SKILL.md            # Code review skill instructions
├── cypress/
│   ├── downloads/                          # Files downloaded during test runs
│   ├── results/                            # Mochawesome JSON/HTML reports and execution/review outputs
│   ├── screenshots/                        # Failure screenshots captured by Cypress
│   ├── src/
│   │   ├── pages/
│   │   │   ├── PageManager.ts              # Centralizes and exports the `pages` singleton
│   │   │   ├── page-elements/              # DOM selector definitions (no actions/assertions)
│   │   │   │   ├── admin-elements/admin-elements.ts
│   │   │   │   ├── cart-elements/cart-elements.ts
│   │   │   │   ├── home-elements/home-elements.ts
│   │   │   │   ├── login-elements/login-elements.ts
│   │   │   │   ├── product-details-elements/product-details-elements.ts
│   │   │   │   ├── register-elements/register-elements.ts
│   │   │   │   └── shopping-list-elements/shopping-list-elements.ts
│   │   │   └── page-objects/               # User actions and UI/business assertions
│   │   │       ├── admin/AdminPage.ts
│   │   │       ├── cart/CartPage.ts
│   │   │       ├── home/HomePage.ts
│   │   │       ├── login/LoginPage.ts
│   │   │       ├── product-details/ProductDetailsPage.ts
│   │   │       ├── register/RegisterPage.ts
│   │   │       └── shopping-list/ShoppingListPage.ts
│   │   └── tests/                          # Cypress E2E test specifications (*.cy.ts)
│   │       ├── admin.cy.ts
│   │       ├── home.cy.ts
│   │       ├── login.cy.ts
│   │       ├── register.cy.ts
│   │       └── shopping-list.cy.ts
│   └── support/
│       ├── api.ts                          # ServeRest REST API test-data helpers
│       └── e2e.ts                          # Global Cypress support file loaded before specs
├── app.feature                             # BDD feature specifications
├── cypress.config.ts                       # Cypress E2E and Mochawesome reporter configuration
├── package.json                            # Dependencies and npm scripts
├── README.md                               # Project quickstart documentation
└── tsconfig.json                           # TypeScript compiler configuration
```

---

## Architectural Layers

```mermaid
flowchart LR
    Tests["Test Specs (cypress/src/tests/*.cy.ts)"] --> PM["PageManager (pages)"]
    Tests --> API["API Helpers (cypress/support/api.ts)"]
    PM --> PO["Page Objects (page-objects/)"]
    PO --> PE["Page Elements (page-elements/)"]
    PE --> UI["Front ServeRest UI (https://front.serverest.dev)"]
    API --> BE["ServeRest API (https://serverest.dev)"]
```

### 1. Page Elements (`cypress/src/pages/page-elements/`)
- **Responsibility**: Pure DOM selector mapping.
- **Convention**: Each module exports a plain object whose methods return `Cypress.Chainable` element queries (e.g., `() => cy.get('[data-testid="email"]')`).
- **Constraints**: Contains no clicks, typing, navigation, or assertions. Isolates selector maintenance to a single layer.

### 2. Page Objects (`cypress/src/pages/page-objects/`)
- **Responsibility**: Encapsulate user interactions (e.g., `visit()`, `fillEmail()`, `login()`, `clickLogout()`) and UI/business assertions (e.g., `validateLoginFormVisible()`, `validateAlertMessage()`).
- **Convention**: Each screen or feature has a dedicated class (`LoginPage`, `RegisterPage`, `HomePage`, `ProductDetailsPage`, `ShoppingListPage`, `CartPage`, `AdminPage`) that imports only its corresponding `*-elements` module.

### 3. Page Manager (`cypress/src/pages/PageManager.ts`)
- **Responsibility**: Instantiates all Page Object classes in one place and exports a shared `pages` singleton (`export const pages = new PageManager()`).
- **Benefit**: Tests import `pages` once and access every page cleanly (`pages.login`, `pages.register`, `pages.home`, `pages.productDetails`, `pages.shoppingList`, `pages.cart`, `pages.admin`).

### 4. Test Specs (`cypress/src/tests/`)
- **Responsibility**: Define E2E test suites (`*.cy.ts`) covering authentication, user registration, product browsing, shopping list/cart flows, and admin operations.
- **Convention**: Specs interact with the UI through `pages` methods and use `cypress/support/api.ts` for fast test data setup.

### 5. Support & API Helpers (`cypress/support/`)
- **`e2e.ts`**: Global Cypress support file executed before each spec (place for global hooks or custom commands).
- **`api.ts`**: Provides typed helpers (`ApiUser`, `ApiProduct`) that call `https://serverest.dev` directly via `cy.request()` to seed isolated test data:
  - `buildUniqueEmail(prefix)`
  - `createUserViaApi(overrides)`
  - `loginViaApi(email, password)`
  - `createProductViaApi(token, overrides)`
  - `seedProductViaApi(overrides)`

---

## Configuration & Tooling

### Cypress (`cypress.config.ts`)
- **`baseUrl`**: `https://front.serverest.dev`
- **`specPattern`**: `cypress/src/tests/**/*.cy.ts`
- **`supportFile`**: `cypress/support/e2e.ts`
- **Viewport**: `1280 x 720`
- **Reporter**: `mochawesome` (`reportDir: 'cypress/results'`, `overwrite: false`, `html: true`, `json: true`)
- **Artifacts**: `video: false`, `screenshotOnRunFailure: true`

### TypeScript (`tsconfig.json`)
- Targets `ES2022` (`lib: ["ES2022", "DOM"]`) with `CommonJS` module resolution and `strict: true`.
- Includes `cypress/**/*.ts` and `cypress.config.ts` with `cypress` type definitions (`skipLibCheck: true`, `forceConsistentCasingInFileNames: true`).
- Configured with `noEmit: true` for static type checking.

### Available Scripts (`package.json`)
- `npm run typecheck` — Runs `tsc --noEmit` to validate TypeScript types across the project.
- `npm run cy:open` — Opens the Cypress interactive Test Runner.
- `npm run cy:run` — Runs all E2E specs in headless mode.
- `npm run report:merge` — Merges Mochawesome JSON reports into `cypress/results/mochawesome.json`.
- `npm run report:html` — Generates a consolidated HTML report in `cypress/results/html` from the merged JSON.
