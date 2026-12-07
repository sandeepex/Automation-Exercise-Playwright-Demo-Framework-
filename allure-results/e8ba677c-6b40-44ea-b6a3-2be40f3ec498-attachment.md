# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\HomeTest.spec.ts >> Automation Exercise - Home Page Test Suite >> TC16 - Verify Navigation to Video Tutorials Page
- Location: tests\UI\HomeTest.spec.ts:164:5

# Error details

```
TypeError: homePage.openHomePage is not a function
```

# Test source

```ts
  1   | 
  2   | import { test, expect } from '../../fixtures/BaseFixture';
  3   | import { ENV } from '../../config/env';
  4   | 
  5   | test.describe('Automation Exercise - Home Page Test Suite', () => {
  6   | 
  7   |     // ==================== Navigate to Home Page ==================== //
  8   | 
  9   |     test.beforeEach(async ({ homePage }) => {
  10  | 
> 11  |         await homePage.openHomePage(ENV.BASE_URL);
      |                        ^ TypeError: homePage.openHomePage is not a function
  12  | 
  13  |     });
  14  | 
  15  |     // ==================== TC01 - Verify Home Page ==================== //
  16  | 
  17  |     test('TC01 - Verify Home Page URL and Title', async ({ page }) => {
  18  | 
  19  |         await expect(page).toHaveURL(ENV.BASE_URL);
  20  |         await expect(page).toHaveTitle(/Automation Exercise/);
  21  | 
  22  |     });
  23  | 
  24  |     // ==================== TC02 - Verify Logo ==================== //
  25  | 
  26  |     test('TC02 - Verify Website Logo Visibility', async ({ homePage }) => {
  27  | 
  28  |         await expect(homePage.logo).toBeVisible();
  29  | 
  30  |     });
  31  | 
  32  |     // ==================== TC03 - Verify Navigation Links ==================== //
  33  | 
  34  |     test('TC03 - Verify All Navigation Links Visibility', async ({ homePage }) => {
  35  | 
  36  |         await expect(homePage.homeLink).toBeVisible();
  37  |         await expect(homePage.productsLink).toBeVisible();
  38  |         await expect(homePage.cartLink).toBeVisible();
  39  |         await expect(homePage.signupLoginLink).toBeVisible();
  40  |         await expect(homePage.testCasesLink).toBeVisible();
  41  |         await expect(homePage.apiTestingLink).toBeVisible();
  42  |         await expect(homePage.videoTutorialsLink).toBeVisible();
  43  |         await expect(homePage.contactUsLink).toBeVisible();
  44  | 
  45  |     });
  46  | 
  47  |     // ==================== TC04 - Verify Slider ==================== //
  48  | 
  49  |     test('TC04 - Verify Home Page Slider Visibility', async ({ homePage }) => {
  50  | 
  51  |         await expect(homePage.slider).toBeVisible();
  52  | 
  53  |     });
  54  | 
  55  |     // ==================== TC05 - Verify Features Items ==================== //
  56  | 
  57  |     test('TC05 - Verify Features Items Heading', async ({ homePage }) => {
  58  | 
  59  |         await expect(homePage.featuresItems).toBeVisible();
  60  | 
  61  |     });
  62  | 
  63  |     // ==================== TC06 - Verify Category Section ==================== //
  64  | 
  65  |     test('TC06 - Verify Category Section Visibility', async ({ homePage }) => {
  66  | 
  67  |         await expect(homePage.categorySection).toBeVisible();
  68  | 
  69  |     });
  70  | 
  71  |     // ==================== TC07 - Verify Brands Section ==================== //
  72  | 
  73  |     test('TC07 - Verify Brands Section Visibility', async ({ homePage }) => {
  74  | 
  75  |         await expect(homePage.brandsSection).toBeVisible();
  76  | 
  77  |     });
  78  | 
  79  |     // ==================== TC08 - Verify Subscription Section ==================== //
  80  | 
  81  |     test('TC08 - Verify Subscription Section Visibility', async ({ homePage }) => {
  82  | 
  83  |         await homePage.scrollToElement(
  84  |             homePage.subscriptionHeading,
  85  |             'Subscription Heading'
  86  |         );
  87  | 
  88  |         await expect(homePage.subscriptionHeading).toBeVisible();
  89  |         await expect(homePage.subscriptionEmail).toBeVisible();
  90  |         await expect(homePage.subscribeButton).toBeVisible();
  91  | 
  92  |     });
  93  | 
  94  |     // ==================== TC09 - Verify Subscription ==================== //
  95  | 
  96  |     test('TC09 - Verify Subscription With Valid Email', async ({ homePage }) => {
  97  | 
  98  |         await homePage.subscribe('testqa2026@gmail.com');
  99  | 
  100 |         await expect(homePage.subscriptionSuccess).toBeVisible();
  101 | 
  102 |     });
  103 | 
  104 |     // ==================== TC10 - Verify Footer ==================== //
  105 | 
  106 |     test('TC10 - Verify Footer Visibility', async ({ homePage }) => {
  107 | 
  108 |         await expect(homePage.footer).toBeVisible();
  109 | 
  110 |     });
  111 | 
```