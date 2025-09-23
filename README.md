# Cypress Skills

This repository demonstrates best practices, integrations, and reporting tools for end-to-end automation using Cypress on [automationexercise.com](https://automationexercise.com/).

## Table of Contents

- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Running Tests](#running-tests)
- [Test Organization](#test-organization)
- [Page Object Model](#page-object-model)
- [Fixtures & Test Data](#fixtures--test-data)
- [Custom Commands & Utilities](#custom-commands--utilities)
- [Continuous Integration](#continuous-integration)
- [Contributing](#contributing)
- [License](#license)

---

## Project Structure

```
cypress-skills/
├── cypress/
│   ├── downloads/
│   ├── e2e/
│   │   ├── Cart.cy.js
│   │   ├── Header.cy.js
│   │   ├── Home.cy.js
│   │   ├── Login.cy.js
│   │   ├── Products.cy.js
│   │   ├── Signup.cy.js
│   │   └── API_TestCases/
│   │       └── PokeAPI.cy.js
│   ├── fixtures/
│   │   ├── productsData.json
│   │   ├── sample.txt
│   │   └── userData.json
│   ├── pages/
│   │   ├── CartPage.js
│   │   ├── ContactUsPage.js
│   │   ├── HeaderPage.js
│   │   ├── HomePage.js
│   │   ├── LoginPage.js
│   │   ├── ProductPage.js
│   │   ├── SignupPage.js
│   │   ├── TestCasesPage.js
│   │   └── PageManager/
│   │       └── PageManager.js
│   ├── screenshots/
│   └── support/
│       ├── BaseActions.js
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── .gitignore
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository:**
   ```sh
   git clone https://github.com/rjlopezguardado/cypress-skills.git
   cd cypress-skills
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

## Running Tests

### Open Cypress Test Runner (GUI)

```sh
npm run open
```

### Run All Tests in Headless Mode

```sh
npm run run
```

## Test Organization

- All test specs are located in [`cypress/e2e/`](cypress/e2e/).
- Each `.cy.js` file targets a specific feature or page:
  - `Login.cy.js` - Login scenarios
  - `Signup.cy.js` - Signup scenarios
  - `Products.cy.js` - Product listing and search
  - `Cart.cy.js` - Cart and checkout flows
  - `Header.cy.js` - Header navigation and Contact Us
  - `Home.cy.js` - Home page tests
  - `API_TestCases/PokeAPI.cy.js` - Example API test

## Page Object Model

- Page objects are in [`cypress/pages/`](cypress/pages/).
- Each page class encapsulates selectors and actions for a specific UI page.
- The [`PageManager`](cypress/pages/PageManager/PageManager.js) centralizes access to all page objects and test data.

Example usage in a test:
```js
import { PageManager } from "../pages/PageManager/PageManager";
const pm = new PageManager();
pm.loginPageObject.validLogin(email, password);
```

## Fixtures & Test Data

- Test data is stored in [`cypress/fixtures/`](cypress/fixtures/):
  - [`userData.json`](cypress/fixtures/userData.json): User credentials and form data
  - [`productsData.json`](cypress/fixtures/productsData.json): Product names and prices
  - [`sample.txt`](cypress/fixtures/sample.txt): Sample file for upload tests

## Custom Commands & Utilities

- Custom commands can be added in [`cypress/support/commands.js`](cypress/support/commands.js).
- Shared actions (e.g., file upload, title assertion) are implemented in [`BaseActions`](cypress/support/BaseActions.js).

## Continuous Integration

- This project includes a GitHub Actions workflow for CI:
  - See [`.idea/workflows/ci.yml`](.idea/workflows/ci.yml)
  - On every push or pull request to `main`, Cypress tests are run automatically.
  - Screenshots and videos are uploaded as artifacts on failure.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a pull request

## License

This project is licensed under the ISC License. See [package.json](package.json) for details.
