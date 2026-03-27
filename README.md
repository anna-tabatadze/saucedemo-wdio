# SauceDemo WebDriverIO Test Suite

Automated end-to-end tests for [https://www.saucedemo.com](https://www.saucedemo.com) covering the **"Dynamic Content"** flow.

## Test Cases

### UC-1 — Product Details Verification
1. Login with `standard_user`.
2. Read price and description for a product from the Inventory page.
3. Navigate to the Product Details page by clicking the product title.
4. Verify that price and description match the values from the Inventory page.
5. Add the item to the cart from the Details page.

Products tested (parametrized in `uc1.productDetails.spec.js`):
- Sauce Labs Fleece Jacket
- Sauce Labs Bike Light

### UC-2 — Footer & Social Links
1. Login and scroll to the footer.
2. Verify Twitter, Facebook, and LinkedIn links are present.
3. *(Bonus)* Click each link and verify it opens the correct URL in a new tab.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [WebDriverIO v9](https://webdriver.io/) | Test runner & browser automation |
| Mocha | Test framework (BDD) |
| Page Object Model | Test architecture pattern |
| geckodriver | Firefox WebDriver binary |
| edgedriver | Microsoft Edge WebDriver binary |

**Browsers:** Firefox + Microsoft Edge (run in parallel)
**Locator strategy:** Mix of CSS selectors and XPath expressions

---

## Project Structure

```
saucedemo-wdio/
├── test/
│   ├── pageObjects/
│   │   ├── LoginPage.js          # Login page POM
│   │   ├── InventoryPage.js      # Product list page POM
│   │   ├── ProductDetailsPage.js # Single product page POM
│   │   └── FooterPage.js         # Footer / social links POM
│   ├── specs/
│   │   ├── uc1.productDetails.spec.js   # UC-1 tests
│   │   └── uc2.footerLinks.spec.js      # UC-2 tests
│   └── utils/
│       └── logger.js             # Custom logger (console + file)
├── logs/                         # Generated log files (auto-created)
├── wdio.conf.js                  # WebDriverIO configuration
├── package.json
└── README.md
```

---

## Prerequisites

- **Node.js** v18 or later
- **Microsoft Edge** browser installed
- **Firefox** browser installed

---

## Installation

```bash
cd saucedemo-wdio
npm install
```

> `edgedriver` and `geckodriver` binaries are downloaded automatically by npm.

---

## Running the Tests

### Run all tests (both browsers, in parallel)

```bash
npm test
```

### Run UC-1 only (Product Details)

```bash
npm run test:uc1
```

### Run UC-2 only (Footer & Social Links)

```bash
npm run test:uc2
```

---

## Logging

Each test run creates a timestamped log file in the `logs/` directory, e.g.:

```
logs/test-run-2026-03-27T10-00-00-000Z.log
```

Log lines include:
- Timestamp
- Log level (`INFO`, `WARN`, `ERROR`)
- A `[Product: "..."]` prefix for product-specific entries, making it easy to trace which product was being verified at any point.

Example output:
```
[2026-03-27T10:00:01.123Z] [INFO ] UC-1 suite starting — logging in as standard_user
[2026-03-27T10:00:03.456Z] [INFO ] [Product: "Sauce Labs Fleece Jacket"] Reading price and description from Inventory page
[2026-03-27T10:00:04.789Z] [INFO ] [Product: "Sauce Labs Fleece Jacket"] Details page loaded successfully
```

---

## Generating an HTML Report

To add an HTML report, install the Allure reporter:

```bash
npm install @wdio/allure-reporter allure-commandline --save-dev
```

Then add to `wdio.conf.js` reporters:

```js
reporters: ['spec', ['allure', { outputDir: 'allure-results' }]],
```

After running tests:

```bash
npx allure generate allure-results --clean && npx allure open
```
