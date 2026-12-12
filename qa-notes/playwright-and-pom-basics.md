# Playwright & Page Object Model (POM) Basics

## Why Playwright?
- Cross-browser automation across Chromium, Firefox, and WebKit
- Built-in **auto-waiting** before actions and assertions, reducing flaky tests
- Rich **locators** (`getByRole`, `getByText`, `getByPlaceholder`, CSS, XPath)
- Built-in HTML reports, screenshots, videos, and trace viewer for debugging

---

## Common Playwright Actions & Assertions
```js
await page.goto('https://example.com');
await page.getByPlaceholder('Username').fill('Admin');
await page.getByRole('button', { name: 'Login' }).click();
await expect(page).toHaveURL(/dashboard/);
await expect(page.getByRole('heading')).toBeVisible();
```

---

## Page Object Model (POM) Architecture
In this repository, automation frameworks are organized using a layered POM structure:

1. **`BaseLibrary/` (`BaseClass.spec.js`)** — Holds shared `page` / `expect` setup and reusable browser helpers (`launchbrowserandgotourl`, waits, navigation).
2. **`PageObject/` (`*Object.spec.js`)** — Centralizes page locators so UI selector changes only need updating in one place.
3. **`PageActions/` (`*Action.spec.js`)** — Extends the page object class and exposes readable business actions (`enterusername`, `clickonloginbutton`, `selectOriginStation`).
4. **`TestScripts/` (`*TestScript.spec.js`)** — Contains actual `test.describe` / `test` cases and assertions using the PageAction classes.
