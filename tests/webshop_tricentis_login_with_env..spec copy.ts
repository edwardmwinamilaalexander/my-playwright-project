import { test, expect } from '@playwright/test';
import { DemoWebshopTricentisUsers, TestURLs } from '../utils/test-data';

test('login with environment variables', async ({ page }) => {
  // Go to demo tricentis
  await page.goto(TestURLs.webshopTricentis);

  // Go to login page
  await page.getByRole('link', { name: 'Log in' }).click();

  // Fill in email address
  await page
    .getByRole('textbox', { name: 'Email:' })
    .fill(DemoWebshopTricentisUsers.valid.username);
  // Fill in password
  await page
    .getByRole('textbox', { name: 'Password:' })
    .fill(DemoWebshopTricentisUsers.valid.password);

  // Click on login button
  await page.getByRole('button', { name: 'Log in' }).click();

  // assertions
  await expect(
    page.getByRole('link', { name: DemoWebshopTricentisUsers.valid.username }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
});



test('login with invalid email', async ({ page }) => {
  // Go to demo tricentis
  await page.goto(TestURLs.webshopTricentis);

  // Go to login page
  await page.getByRole('link', { name: 'Log in' }).click();

  // Fill in email address
  await page
    .getByRole('textbox', { name: 'Email:' })
    .fill(DemoWebshopTricentisUsers.invalid_email.username);
  // Fill in password
  await page
    .getByRole('textbox', { name: 'Password:' })
    .fill(DemoWebshopTricentisUsers.valid.password);

  // Click on login button
  await page.getByRole('button', { name: 'Log in' }).click();

  // assertions
  await expect(
     page.getByText('Login was unsuccessful. Please correct the errors and try again. No customer account found')
  ).toBeVisible();
});

test('login with invalid Password', async ({ page }) => {
  // Go to demo tricentis
  await page.goto(TestURLs.webshopTricentis);

  // Go to login page
  await page.getByRole('link', { name: 'Log in' }).click();

  // Fill in email address
  await page
    .getByRole('textbox', { name: 'Email:' })
    .fill(DemoWebshopTricentisUsers.valid.username);
  // Fill in password
  await page
    .getByRole('textbox', { name: 'Password:' })
    .fill(DemoWebshopTricentisUsers.invalid_password.password);

  // Click on login button
  await page.getByRole('button', { name: 'Log in' }).click();

  // assertions
  await expect(
    page.getByText('Login was unsuccessful. Please correct the errors and try again. No customer account found')
  ).toBeVisible();
});
