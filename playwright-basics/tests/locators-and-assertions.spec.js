// @ts-check
import { test, expect } from '@playwright/test';

test.describe('Playwright Basics - Locators & Assertions', () => {
  test('navigate and verify heading and link locators', async ({ page }) => {
    await page.goto('https://playwright.dev/');

    await expect(page).toHaveTitle(/Playwright/);

    const getStarted = page.getByRole('link', { name: 'Get started' });
    await expect(getStarted).toBeVisible();
    await getStarted.click();

    await expect(page).toHaveURL(/docs\/intro/);
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });
});
