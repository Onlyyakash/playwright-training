# QA Automation & Playwright Training

This repository documents my 2-month QA Engineering & Test Automation learning journey—covering software testing fundamentals, manual testing artifacts, JavaScript & OOP basics, Playwright fundamentals, and Page Object Model (POM) automation frameworks.

---

## Repository Structure

### 1. QA Notes (`qa-notes/`)
Concise reference guides covering core QA & automation fundamentals:
- `testing-basics.md` — Software testing overview, manual vs automation testing, verification vs validation
- `sdlc-and-stlc.md` — SDLC & STLC phases and key differences
- `test-cases-and-bug-lifecycle.md` — Testing types, bug lifecycle, severity vs priority, and manual test case template
- `playwright-and-pom-basics.md` — Playwright locators, assertions, and Page Object Model architecture

### 2. Manual Testing (`manual-testing/`)
Manual test case spreadsheets and documentation:
- `ixigo-trains/Ixigo_Trains_Test_Cases_Sheet.xlsx` — Functional, negative, and UI test cases for Ixigo Train Search
- `ixigo-trains/Ixigo_Trains_5_Members_Test_Cases.xlsx` — Consolidated team test case suite across 5 modules

### 3. JavaScript Basics (`js-practice/`)
Core JavaScript programming exercises runnable with Node.js:
- `variables-and-datatypes.js` — Variables, primitive types, arrays, and objects
- `operators-and-conditions.js` — Conditional logic and `switch` statements
- `loops-and-functions.js` — Loops, function declarations, and arrow functions
- `arrays-and-strings.js` — Array transformations (`map`, `filter`) and string methods
- `number-programs.js` — Classic logic programs (Fibonacci, Prime, Palindrome, Factorial)

### 4. JavaScript OOP (`js-oop/`)
Object-oriented programming and error handling concepts:
- `classes-and-constructors.js` — Classes, constructors, and static members
- `inheritance-and-overriding.js` — `extends`, `super()`, and method overriding (POM style)
- `encapsulation-collections-errors.js` — Private fields, `Set`, `Map`, and `try / catch / finally`

### 5. Playwright Basics (`playwright-basics/`)
Initial Playwright project setup, configuration (`playwright.config.js`), GitHub Actions CI workflow, and foundational test examples:
- `ab-cd.js` — Introductory Node script
- `tests/example.spec.js` — Starter Playwright test suite
- `tests/locators-and-assertions.spec.js` — Basic locators (`getByRole`) and web-first assertions (`toHaveTitle`, `toHaveURL`, `toBeVisible`)

### 6. OrangeHRM POM (`orangehrm-pom/`)
Playwright Page Object Model framework for OrangeHRM covering Login, Admin Search, Admin Checkbox Delete, and MyInfo workflows:
- `tests/BaseLibrary/BaseClass.spec.js` — Shared browser & helper methods
- `tests/PageObject/` — Page locators (`LoginPageObject`, `AdminPageObject`, `CheckBoxAdminObject`, `MyInfoPageObject`)
- `tests/PageActions/` — Page action methods
- `tests/TestScripts/` — End-to-end test scripts
- `screenshots/` — Captured execution screenshots

### 7. Ixigo Train Search POM (`ixigo-pom/`)
Playwright Page Object Model framework for Ixigo Trains search, station autocomplete, swap functionality, negative validation, and input safety checks:
- `tests/BaseLibrary/BaseClass.spec.js`
- `tests/PageObject/IxigoTrainSearchPageObject.spec.js`
- `tests/PageActions/IxigoTrainSearchAction.spec.js`
- `tests/TestScripts/IxigoTrainSearchTestScript.spec.js`

### 8. SauceDemo POM (`saucedemo-pom/`)
Playwright Page Object Model framework for SauceDemo login automation, including Playwright configuration and GitHub Actions workflow:
- `tests/BaseLibrary/BaseClass.spec.js`
- `tests/PageObject/LoginPageObject.spec.js`
- `tests/PageActions/LoginPageAction.spec.js`
- `tests/TestScripts/LoginTestScript.spec.js`
- `tests/example.spec.js`

---

## How to Run

### Run JavaScript & OOP Practice Scripts
```bash
node js-practice/variables-and-datatypes.js
node js-practice/number-programs.js
node js-oop/inheritance-and-overriding.js
```

### Run Any Playwright Project
Navigate to the project folder (`playwright-basics`, `orangehrm-pom`, `ixigo-pom`, or `saucedemo-pom`), install dependencies, and run Playwright:

```bash
cd orangehrm-pom
npm install
npx playwright install
npx playwright test
```

View the HTML report after a run:
```bash
npx playwright show-report
```
