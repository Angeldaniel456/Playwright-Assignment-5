# Task 5: Assertions and Debugging in Playwright

## 1. What are Assertions?
Assertions are used to verify that the actual result matches the
expected result. Without assertions, a test only performs actions
but does not check whether the application works correctly.
Example: await expect(page).toHaveURL(/login/);

## 2. Hard Assertion vs Soft Assertion
Hard Assertion: If it fails, the test stops immediately and
remaining steps are not executed.
Example: await expect(page.locator('h1')).toBeVisible();

Soft Assertion: If it fails, the test continues executing the
remaining steps and reports all failures at the end.
Example: await expect.soft(page.locator('h1')).toBeVisible();

## 3. Debugging Methods in Playwright
- --headed mode: Runs the test with the browser visible.
- --debug mode: Opens Playwright Inspector and pauses the test.
- page.pause(): Pauses execution at that line in the code.
- Playwright Inspector: Step through actions and pick locators.
- Trace Viewer: View screenshots and actions after a failure.
- UI Mode: npx playwright test --ui

## 4. How Debugging Tools Help
--headed helps to visually see what happens in the browser.
--debug and page.pause() stop the test so we can inspect
elements and locators. Playwright Inspector helps to step
over each action and find why a locator or assertion failed.