# Software Testing Basics

## What is Software Testing?
Software testing is the process of evaluating and verifying that a software application behaves as expected, meets user requirements, and is free of critical defects before release.

### Why Do We Test?
- Catch defects early before end users encounter them
- Verify that every feature works according to functional and business requirements
- Improve overall software quality, reliability, and user experience
- Reduce maintenance costs by fixing bugs earlier in the development cycle

---

## Manual Testing vs Automation Testing

### Manual Testing
In manual testing, a QA engineer executes test cases by hand without using automation scripts—opening the application, interacting with UI elements, entering test data, and comparing actual results against expected results.

**When to use Manual Testing:**
- Newly developed or rapidly changing features
- Exploratory and ad-hoc testing
- Usability and UI/UX visual checks (layout, alignment, colors, readability)
- One-off scenarios where script maintenance would cost more than manual execution

### Automation Testing
In automation testing, test scripts are written using tools such as Playwright, Selenium, or Cypress to execute repetitive checks automatically and consistently.

**When to use Automation Testing:**
- Regression suites that must run repeatedly across releases
- Data-driven tests with multiple input combinations
- Cross-browser testing (Chromium, Firefox, WebKit)
- Continuous Integration (CI/CD) pipelines for fast feedback

---

## Verification vs Validation
- **Verification ("Are we building the product right?")** — Static checks such as reviewing requirements, design documents, and test plans before execution.
- **Validation ("Are we building the right product?")** — Dynamic testing by running the application and verifying actual behavior against user expectations.
