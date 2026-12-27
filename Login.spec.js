const { test, expect } = require('@playwright/test');

test.describe('QA Brains Login Module', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://practice.qabrains.com/ecommerce/login');
  });

  // Smoke Testing
  test('Valid Login @smoke', async ({ page }) => {

    await page.locator('input[type="email"]').fill('test@qabrains.com');
    await page.locator('input[type="password"]').fill('Password123');
    await page.locator('button[type="submit"]').waitFor({state: 'visible'});

    await page.locator('button[type="submit"]').click();
    await expect(page).not.toHaveURL(/login/);  
  });

  // Regression Testing
  test('Invalid Login @regression', async ({ page }) => {

    await page.locator('input[type="email"]').fill('wrong@gmail.com');
    await page.locator('input[type="password"]').fill('wrong123');

    await page.locator('button[type="submit"]').waitFor({state: 'visible'});
    await page.locator('button[type="submit"]').click();

    await expect (page).toHaveURL(/login/);
  });

  // Sanity Testing
  test('Empty Email Validation @sanity', async ({ page }) => {

    await page.locator('input[type="password"]').fill('Password123');

    await page.locator('button[type="submit"]').waitFor({state: 'visible'});
    await page.locator('button[type="submit"]').click();

    await expect(
      page.locator('input[type="email"]')).toHaveValue('');
      await expect(page).toHaveURL(/login/);

  });

});