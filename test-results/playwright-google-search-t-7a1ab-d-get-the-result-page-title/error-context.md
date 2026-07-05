# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: playwright-google-search\tests\google-search.spec.ts >> Google Search - Amazon >> should search Amazon on Google and get the result page title
- Location: playwright-google-search\tests\google-search.spec.ts:5:7

# Error details

```
Error: page.waitForSelector: Target page, context or browser has been closed
Call log:
  - waiting for locator('#search') to be visible

```

# Test source

```ts
  1  | import { expect, type Page, type Locator } from '@playwright/test';
  2  | export class GooglePage {
  3  |   readonly page: Page;
  4  |   readonly searchBox: Locator;
  5  |   readonly searchResultLinks: Locator;
  6  | 
  7  |   constructor(page: Page) {
  8  |     this.page = page;
  9  |     this.searchBox = page.locator('textarea[name="q"], input[name="q"]');
  10 |     this.searchResultLinks = page.locator('a:has(h3)');
  11 |   }
  12 | 
  13 |   async goto() {
  14 |     await this.page.goto('https://www.google.com');
  15 | 
  16 |     // Accept cookie consent dialog if it appears (common in EU/UK regions)
  17 |     const acceptButton = this.page.getByRole('button', { name: /accept all|i agree/i });
  18 |     if (await acceptButton.isVisible().catch(() => false)) {
  19 |       await acceptButton.click();
  20 |     }
  21 |   }
  22 | 
  23 |   async search(query: string) {
  24 |     await this.searchBox.fill(query);
  25 |     await this.searchBox.press('Enter');
> 26 |     await this.page.waitForSelector('#search');
     |                     ^ Error: page.waitForSelector: Target page, context or browser has been closed
  27 |   }
  28 | 
  29 |   async clickResultByIndex(index: number = 0) {
  30 |     const resultTitle = this.searchResultLinks.nth(index);
  31 |     await resultTitle.click();
  32 |   }
  33 | }
  34 | 
```