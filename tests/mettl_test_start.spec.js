const { test, expect } = require('@playwright/test');

test.describe('Mettl Test Start Flow', () => {
  test('should navigate to test and validate finish button', async ({ page }) => {
    // Navigate to the test URL
    await page.goto('https://tests.mettl.pro/v2/authenticateKey/8i1jgb4ohs');

    // Click the proceed button (wait for it to be visible first)
    await page.waitForSelector('button:has-text("Proceed")', { state: 'visible' });
    await page.click('button:has-text("Proceed")');
    await page.click('button:has-text("Proceed")');

    // Fill registration fields
    await page.waitForSelector('input[placeholder="Enter Email Address"]', { state: 'visible' });
    await page.fill('input[placeholder="Enter Email Address"]', 'test.automation5@example.com');
    await page.fill('input[placeholder="Enter First Name"]', 'Test User5');
    await page.fill('input[placeholder="Enter Last Name"]', 'Automation5');

    // Accept terms and conditions (checkbox with long label)
    const termsCheckbox = page.getByRole('checkbox', { name: /By using our offerings and services/i });
    await expect(termsCheckbox).toBeVisible();
    await termsCheckbox.check();

    // Wait for Submit button to be enabled and click
    const submitBtn = page.getByRole('button', { name: /^Submit$/ });
    await expect(submitBtn).toBeEnabled();
    await submitBtn.click();

    // Wait for Start Test button and click
    const startTestBtn = page.getByRole('button', { name: /Start Test/i });
    await startTestBtn.waitFor({ state: 'visible', timeout: 20000 });
    await startTestBtn.click();

    // Wait for Proceed To Test button and click if present
    const proceedToTestBtn = page.getByRole('button', { name: /Proceed To Test/i });
    if (await proceedToTestBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await proceedToTestBtn.click();
    }

    // Wait for the test interface to load and verify Finish Test button
    const finishTestButton = page.getByRole('button', { name: /Finish Test/i });
    await expect(finishTestButton).toBeVisible({
      timeout: 60000 // Increased timeout for test interface to load
    });
  });
});
