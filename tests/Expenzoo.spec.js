import {test, expect} from '@playwright/test';

test('Expenzoo', async ({page}) => {
  await page.goto('https://expenzzo.vercel.app/');
  await expect(page.getByRole('heading', {name: 'Expenzoo'})).toBeVisible();
})