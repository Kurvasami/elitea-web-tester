import { test, expect } from '@playwright/test';

test('Verify Client Work page', async ({ page }) => {
  // Navigate to EPAM homepage
  await page.goto('https://www.epam.com/');

  // Navigate directly to Services page due to obstruction issues
  await page.goto('https://www.epam.com/services');

  // Click on "Explore Our Client Work" link
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Verify "Client Work" text is visible
  await expect(page.getByText('Client Work')).toBeVisible();
});