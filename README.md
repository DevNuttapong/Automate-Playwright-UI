# 🚀 Automate Playwright UI

[![Playwright](https://img.shields.io/badge/-Playwright-45ba4b?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/-Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![GitHub Actions](https://img.shields.io/badge/-GitHub_Actions-2088FF?style=for-the-badge&logo=github-actions&logoColor=white)](https://github.com/features/actions)

A professional, scalable, and maintainable End-to-End (E2E) testing framework built with **Playwright** and **TypeScript**. This project demonstrates industry best practices for test automation, featuring a robust architecture suitable for enterprise-level test suites.

## 🎯 Architecture Overview

This framework is built upon proven design patterns to ensure scalability and ease of maintenance:

- **Page Object Model (POM):** Encapsulates page locators and behaviors into reusable classes (`pages/` directory), separating test logic from UI structure.
- **Custom Fixtures:** Utilizes Playwright's `test.extend` (`utils/baseTest.ts`) to inject Page Objects directly into tests, reducing boilerplate and improving test readability.
- **Data-Driven Testing (DDT):** Test data is isolated in JSON files (`data/` directory) and dynamically loaded into test suites, allowing for massive test coverage without duplicating code.
- **Continuous Integration:** Fully integrated with GitHub Actions (`.github/workflows/`), ensuring tests run automatically in isolated environments upon code changes.

## 📁 Project Structure

```text
Automate-Playwright-UI/
├── .github/workflows/      # CI/CD pipelines (GitHub Actions)
├── data/                   # Test data (JSON files for Data-Driven Testing)
│   ├── inputsData.json
│   └── loginData.json
├── pages/                  # Page Object Model classes
│   ├── inputPage.ts
│   └── loginPage.ts
├── tests/                  # Test specification files
│   ├── 001-login-page.spec.ts
│   └── 002-inputs-page.spec.ts
├── utils/                  # Utilities and custom test runner setups
│   └── baseTest.ts         # Custom Playwright test runner with injected fixtures
├── playwright.config.ts    # Global Playwright configuration file
└── package.json            # Node.js dependencies and scripts
```

## 🛠️ Tech Stack

- **[Playwright](https://playwright.dev/):** Next-generation browser automation framework.
- **[TypeScript](https://www.typescriptlang.org/):** Adds static typing, leading to fewer runtime errors and better autocomplete.
- **[Node.js](https://nodejs.org/):** JavaScript runtime environment.

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed on your machine:

- **Node.js** (v16.x or strictly higher)
- **npm** (comes with Node.js)

## 🚀 Installation

1. **Clone the repository** (if applicable):

   ```bash
   git clone <repository_url>
   cd Automate-Playwright-UI
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install --with-deps
   ```

## 🧪 Running the Tests

The framework provides multiple ways to execute the test suite, directly leveraging standard Playwright CLI commands.

### Headless execution (Default)

Run all tests silently in the background. Ideal for CI environments.

```bash
npx playwright test
```

### UI Mode

Open the interactive UI mode to visually debug tests, inspect DOM, and view traces in real-time.

```bash
npx playwright test --ui
```

### Headed Mode

Run tests visually in the browser.

```bash
npx playwright test --headed
```

### Run specific test files

```bash
npx playwright test tests/001-login-page.spec.ts
```

### Debugging tests

Run Playwright Inspector to step through the codebase.

```bash
npx playwright test --debug
```

## 📊 Reporting & Artifacts

After a test run, Playwright automatically generates an immersive HTML report if configured or required.
To explicitly view the latest report:

```bash
npx playwright show-report
```

_Note: Test artifacts like traces and screenshots are configured to be captured on the first retry in `playwright.config.ts` (`trace: 'on-first-retry'`)._

## 🔄 CI/CD Pipeline

The project includes a ready-to-use GitHub Actions workflow located in `.github/workflows/playwright.yml`.

**Pipeline Highlights:**

- Installs dependencies and Playwright browsers securely.
- Executes tests in full parallelism on Linux containers.
- Automatically handles test retries for flaky environments.
- Uploads Playwright HTML Reports and traces as workflow artifacts for failed or passed runs.

## 🤝 Contribution Guidelines

To maintain the architectural integrity of the project:

1. **Locators & Methods:** Always place new selectors and helper functions in the respective Page Object Class within `pages/`.
2. **Setup/Teardown:** Avoid placing setup logic in the test specs (`.spec.ts`). Use the `beforeEach` hooks or extend the `baseTest.ts` fixture.
3. **Hardcoded Data:** Do not hardcode test information (e.g., credentials, text inputs) in the `tests/` directory. Store them in the `data/` directory.

---

_Created and maintained by Nuttapong P._ ✨
