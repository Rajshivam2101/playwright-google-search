import { test, expect } from '@playwright/test';
import { GooglePage } from '../pages/GooglePage';

test.describe('Google Search - Amazon', () => {
  test('should search Amazon on Google and get the result page title', async ({ page }) => {
    const googlePage = new GooglePage(page);

    // 1. Open google.com
    await googlePage.goto();

    // 2. Search for "amazon"
    await googlePage.search('hello world');

    // 3. Click the first search result (expected to be amazon.com)
    await googlePage.clickResultByIndex(0);

    // Wait for navigation to complete
    await page.waitForLoadState('domcontentloaded');

    // 4. Get the title of the opened page
    const title = await page.title();
    console.log(`Page title: ${title}`);

    // Basic assertion to confirm we landed on an Amazon-related page
    expect(title.toLowerCase()).toContain('amazon');
  });
});
