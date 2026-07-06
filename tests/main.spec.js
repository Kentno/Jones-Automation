// @ts-check

import { test, expect } from '@playwright/test';

test('submits the callback form and reaches the thank you page', async ({ page }) => {
  await page.goto('https://test.netlify.app/');

  const nameField = page.locator('#name');
  const emailField = page.locator('#email');
  const phoneField = page.locator('#phone');
  const companyField = page.locator('#company');
  const websiteField = page.locator('#website');
  const employeeField = page.locator('select[name="number_of_employees"]');
  const submitButton = page.getByRole('button', { name: 'Request a call back' });

  await nameField.fill('John Doe');
  await emailField.fill('john.doe@example.com');
  await phoneField.fill('123-456-7890');
  await companyField.fill('Example Inc.');
  await websiteField.fill('https://example.com');
  await employeeField.selectOption({ label: '51-500' });

  await page.screenshot({ path: 'screenshot.png' });

  await expect(nameField).toHaveValue('John Doe');
  await expect(emailField).toHaveValue('john.doe@example.com');
  await expect(phoneField).toHaveValue('123-456-7890');
  await expect(companyField).toHaveValue('Example Inc.');
  await expect(websiteField).toHaveValue('https://example.com');
  await expect(employeeField).toHaveValue('51-500');

  await submitButton.click();
  await expect(page).toHaveURL(/thank-you\.html*/);
  
  console.log('Reached thank you page');
});