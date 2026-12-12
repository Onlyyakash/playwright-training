# Testing Types, Bug Lifecycle, and Test Case Format

## Common Types of Testing

### Functional Testing
Verifies *what* the application does against functional requirements:
- **Unit Testing** — Testing individual functions or components in isolation.
- **Integration Testing** — Verifying interactions between integrated modules or services.
- **System / End-to-End Testing** — Testing complete user flows on the full application.
- **Smoke Testing** — Quick health check on a new build to verify core functionality works.
- **Sanity Testing** — Focused check after a bug fix or minor change to confirm the fix works.
- **Regression Testing** — Re-running existing tests after changes to ensure nothing broke.

### Non-Functional Testing
Verifies *how well* the application performs (performance, load, security, accessibility, usability).

---

## Bug / Defect Lifecycle
1. **New** — QA logs the defect with reproduction steps, expected vs actual result, and evidence (screenshot/video).
2. **Assigned** — The defect is triaged and assigned to a developer.
3. **Open / In Progress** — Developer investigates and works on a fix.
4. **Fixed / Resolved** — Developer resolves the issue and deploys a build for verification.
5. **Retest** — QA verifies the fix on the updated build.
6. **Closed** — If fixed, QA closes the defect; if it still fails, status becomes **Reopened**.

### Severity vs Priority
- **Severity** — Technical impact of the bug on the application (Critical, High, Medium, Low).
- **Priority** — Business urgency to fix the bug (P1/High, P2/Medium, P3/Low).

---

## Standard Manual Test Case Fields
- **Test Case ID** (e.g., `TC_01`)
- **Module / Feature** (e.g., `Train Search`)
- **Test Title / Scenario**
- **Preconditions**
- **Test Steps**
- **Test Data**
- **Expected Result**
- **Actual Result**
- **Status** (`Pass` / `Fail` / `Blocked`)
