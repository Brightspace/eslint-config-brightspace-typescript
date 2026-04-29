import { expect, test } from '@playwright/test';

test.describe('homepage', () => {

	test.beforeEach(async({ page }) => {
		await page.goto('https://example.com');
	});

	test('has the expected title', async({ page }) => {
		await expect(page).toHaveTitle(/Example Domain/);
	});

	test('renders the main heading', async({ page }) => {
		const heading = page.locator('h1');
		await expect(heading).toHaveText('Example Domain');
	});

});
