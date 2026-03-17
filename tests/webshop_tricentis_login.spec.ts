import { test, expect } from '@playwright/test';
test('login to demo_webshop', async ({ page }) => {
  // Go to demo tricentis
  await page.goto('https://demowebshop.tricentis.com/');

  // Go to login page
  await page.getByRole('link', { name: 'Log in' }).click();

  // Fill in email address
  await page.getByRole('textbox', { name: 'Email:' }).fill('mjomba@example.com');
  // Fill in password
  await page.getByRole('textbox', { name: 'Password:' }).fill('mjomba');

  // Click on login button
  await page.getByRole('button', { name: 'Log in' }).click();

  // assertions
  await expect( page.getByRole('link', { name: 'mjomba@example.com' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
});
