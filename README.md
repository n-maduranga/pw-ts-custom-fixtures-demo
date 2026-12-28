# Playwright Custom Fixtures with TypeScript

## Project Overview

This project demonstrates how custom fixtures can be used in Playwright with TypeScript to manage reusable Page Object Model (POM) instances.

The main objective is to reduce repetitive object creation in test cases and improve test readability and maintainability.

## Technologies Used

- Playwright
- TypeScript
- Page Object Model (POM)
- Custom Fixtures
- GitHub

## Project Structure

- `pages/` – Contains page classes, locators and reusable methods.
- `fixtures/` – Contains custom fixture definitions.
- `tests/` – Contains the demonstration test cases.
- `playwright.config.ts` – Contains Playwright configuration settings.
- `package.json` – Contains project dependencies and scripts.

## What Are Custom Fixtures?

Custom fixtures allow us to extend Playwright's built-in test functionality with reusable components.

In this project, custom fixtures are used to initialise page objects and make them available directly within test cases.

## Without Custom Fixtures

Page objects must be initialised within the test:

```typescript
const loginPage = new LoginPage(page);
```

## With Custom Fixtures

The page object can be accessed directly through the fixture:

```typescript
test('Login test', async ({ loginPageFix }) => {
    // Use the page object
});
```

## Benefits

- Reduces repetitive code.
- Centralises page object initialisation.
- Improves test readability.
- Encourages reusable components.
- Simplifies framework maintenance.

## Getting Started

Install project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Execute the tests:

```bash
npx playwright test
```

View the HTML report:

```bash
npx playwright show-report
```

## Learning Outcome

This project provides a practical example of extending Playwright's built-in fixtures to integrate custom page objects into an automation framework.
