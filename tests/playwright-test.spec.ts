import { test, expect } from '@playwright/test';

test('Navigate to EPAM and verify Client Work page', async ({ page }) => {
  // Navigate to EPAM website
  await page.goto('https://www.epam.com/');

  // Click on "Services" from the header menu
  await page.click('text=Services');

  // Click on "Explore Our Client Work" link
  await page.click('text=Explore Our Client Work');

  // Verify that "Client Work" text is visible on the page
  const clientWorkText = await page.locator('text=Client Work');
  await expect(clientWorkText).toBeVisible();
});