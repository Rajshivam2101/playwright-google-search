# Playwright + TypeScript — Google Search Framework

A minimal Playwright TypeScript framework that:
1. Opens `google.com`
2. Searches for **"amazon"**
3. Clicks the first search result
4. Prints and asserts the resulting page **title**

## Project Structure
```
playwright-google-search/
├── pages/
│   └── GooglePage.ts        # Page Object for Google search page
├── tests/
│   └── google-search.spec.ts # The actual test
├── playwright.config.ts      # Playwright configuration
├── package.json
├── tsconfig.json
└── README.md
```

## Setup (in VS Code)

1. **Unzip / copy this folder** into your workspace and open it in VS Code.

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```
   (On Linux you may need `npx playwright install --with-deps`)

4. **Run the test:**
   ```bash
   npm test
   ```
   Or headed (see the browser run visually):
   ```bash
   npm run test:headed
   ```
   Or step-by-step debug mode:
   ```bash
   npm run test:debug
   ```

5. **View the HTML report after a run:**
   ```bash
   npm run report
   ```

## Notes
- The `GooglePage` class in `pages/GooglePage.ts` handles the cookie-consent
  popup automatically (common when running from EU/UK IPs).
- The base URL is set to `https://www.google.com` in `playwright.config.ts`,
  so `googlePage.goto()` just navigates to `/`.
- If Google's DOM selectors change over time (Google updates its markup
  occasionally), you may need to adjust the locators in `GooglePage.ts`.
- Recommended VS Code extension: **Playwright Test for VSCode** (by
  Microsoft) — lets you run/debug tests directly from the editor gutter.
