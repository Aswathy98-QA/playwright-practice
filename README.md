# Playwright Practice

A JavaScript Playwright practice project by **Aswathy B R**, QA Engineer, created while preparing for the TestMu AI Playwright 101 certification and QA automation interviews.

The project contains 30 self-written practice tests covering UI testing, API checks, network mocking, fixtures, and the Page Object Model.

## What is covered

- SauceDemo login testing: valid login, invalid credentials, empty username, locked-out user, and logout
- Product sorting by price from low to high
- Adding a product to the cart, verifying the badge and cart contents, and removing it
- Alerts, confirmation dialogs, prompts, nested frames, and new tabs
- File upload and download
- Table reading and auto-waiting for dynamic content
- Hooks, custom fixtures, and Page Object Model
- Browser contexts, login-state reuse with `storageState`, screenshots, and traces
- Network mocking and modifying API responses with `page.route()`
- Simple API GET and POST checks with the `request` fixture
- Parallel execution with workers

## Project structure

```text
pages/
  LoginPage.js
  ProductsPage.js
tests/
  AFNT.spec.js
  browserbasics.spec.js
  cart.spec.js
  first-test.spec.js
  login.spec.js
  mocking.spec.js
  pom.spec.js
  products.spec.js
  upload.spec.js
fixtures.js
playwright.config.js
```

## Setup

Install the project dependencies:

```bash
npm install
```

Install the Chromium browser used for these practice runs:

```bash
npx playwright install chromium
```

## Run the tests

Run the practice tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run one test file:

```bash
npx playwright test tests/login.spec.js --project=chromium
```

Run tests in headed mode:

```bash
npx playwright test --project=chromium --headed
```

Open the HTML report after a run:

```bash
npx playwright show-report
```

## Notes

- SauceDemo is a public demo application used for login and product-flow practice.
- Generated reports, traces, screenshots, downloads, and saved login state are not committed to this repository.
- This is a learning and interview-portfolio project, and it will continue to grow with checkout and additional framework tests.
