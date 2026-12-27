const { test, expect } = require('@playwright/test');
const testData = require('../testdata.json');

test('Registration using JSON data', async ({ page }) => {

    await page.goto('https://automationteststore.com/index.php?rt=account/create');

    await page.locator('#AccountFrm_firstname').fill(testData.firstName);

    await page.locator('#AccountFrm_lastname').fill(testData.lastName);

    await page.locator('#AccountFrm_email').fill(testData.email);

    await page.locator('#AccountFrm_telephone').fill(testData.telephone);

    await page.locator('#AccountFrm_fax').fill(testData.fax);

    await page.locator('#AccountFrm_company').fill(testData.company);

    // Assertions
    await expect(page.locator('#AccountFrm_firstname')).toHaveValue(testData.firstName);

    await expect(page.locator('#AccountFrm_lastname')).toHaveValue(testData.lastName);

    await expect(page.locator('#AccountFrm_email')).toHaveValue(testData.email);

    console.log('Registration data verified successfully');

});