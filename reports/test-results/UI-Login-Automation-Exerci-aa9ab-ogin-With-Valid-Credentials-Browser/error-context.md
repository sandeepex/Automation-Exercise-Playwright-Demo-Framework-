# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UI\Login.spec.ts >> Automation Exercise - Login Test Suite >> TC02 - Verify Login With Valid Credentials
- Location: AutomationExrcise\tests\UI\Login.spec.ts:26:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=f6e1]:
  - banner [ref=f6e2]:
    - generic [ref=f6e5]:
      - link [ref=f6e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=f6e9]
      - list [ref=f6e12]:
        - listitem [ref=f6e13]:
          - link " Home" [ref=f6e14] [cursor=pointer]:
            - /url: /
            - generic [ref=f6e15]: 
            - text: Home
        - listitem [ref=f6e16]:
          - link " Products" [ref=f6e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=f6e18]: 
            - text: Products
        - listitem [ref=f6e19]:
          - link " Cart" [ref=f6e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=f6e21]: 
            - text: Cart
        - listitem [ref=f6e22]:
          - link " Signup / Login" [ref=f6e23] [cursor=pointer]:
            - /url: /login
            - generic [ref=f6e24]: 
            - text: Signup / Login
        - listitem [ref=f6e25]:
          - link " Test Cases" [ref=f6e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=f6e27]: 
            - text: Test Cases
        - listitem [ref=f6e28]:
          - link " API Testing" [ref=f6e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=f6e30]: 
            - text: API Testing
        - listitem [ref=f6e31]:
          - link " Video Tutorials" [ref=f6e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=f6e33]: 
            - text: Video Tutorials
        - listitem [ref=f6e34]:
          - link " Contact us" [ref=f6e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=f6e36]: 
            - text: Contact us
  - generic [ref=f6e39]:
    - generic [ref=f6e41]:
      - heading "Login to your account" [level=2] [ref=f6e42]
      - generic [ref=f6e43]:
        - textbox "Email Address" [ref=f6e44]: test@example.com
        - textbox "Password" [ref=f6e45]: Password123
        - paragraph [ref=f6e46]: Your email or password is incorrect!
        - button "Login" [ref=f6e47] [cursor=pointer]
    - heading "OR" [level=2] [ref=f6e49]
    - generic [ref=f6e51]:
      - heading "New User Signup!" [level=2] [ref=f6e52]
      - generic [ref=f6e53]:
        - textbox "Name" [ref=f6e54]
        - textbox "Email Address" [ref=f6e55]
        - button "Signup" [ref=f6e56] [cursor=pointer]
  - contentinfo [ref=f6e57]:
    - generic [ref=f6e62]:
      - heading "Subscription" [level=2] [ref=f6e63]
      - generic [ref=f6e64]:
        - textbox "Your email address" [ref=f6e65]
        - button "" [ref=f6e66] [cursor=pointer]
        - paragraph [ref=f6e68]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=f6e72]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  1   | 
  2   | import { test, expect } from '../../fixtures/BaseFixture';
  3   | import testData from '../../test-data/testData.json';
  4   | 
  5   | test.describe('Automation Exercise - Login Test Suite', () => {
  6   | 
  7   |     //============== Navigate to Login Page ==============//
  8   | 
  9   |     test.beforeEach(async ({ homePage }) => {
  10  | 
  11  |         await homePage.openUrl(testData.environment.baseURL);
  12  |         await homePage.navigateToLogin();
  13  | 
  14  |     });
  15  | 
  16  |     //============== TC01 - Verify Login Page ==============//
  17  | 
  18  |     test('TC01 - Verify Login Page Visibility', async ({ loginPage }) => {
  19  | 
  20  |         expect(await loginPage.isLoginHeadingVisible()).toBeTruthy();
  21  | 
  22  |     });
  23  | 
  24  |     //============== TC02 - Valid Login ==============//
  25  | 
  26  |     test('TC02 - Verify Login With Valid Credentials', async ({ loginPage }) => {
  27  | 
  28  |         await loginPage.login(
  29  |             testData.valid.username,
  30  |             testData.valid.password
  31  |         );
  32  | 
> 33  |         expect(await loginPage.isLoggedInUserVisible()).toBeTruthy();
      |                                                         ^ Error: expect(received).toBeTruthy()
  34  | 
  35  |     });
  36  | 
  37  |     //============== TC03 - Invalid Password ==============//
  38  | 
  39  |     test('TC03 - Verify Login With Invalid Password', async ({ loginPage }) => {
  40  | 
  41  |         await loginPage.login(
  42  |             testData.valid.username,
  43  |             testData.invalid.password
  44  |         );
  45  | 
  46  |         expect(await loginPage.getLoginErrorMessage()).toBe(
  47  |             'Your email or password is incorrect!'
  48  |         );
  49  | 
  50  |     });
  51  | 
  52  |     //============== TC04 - Invalid Username ==============//
  53  | 
  54  |     test('TC04 - Verify Login With Invalid Username', async ({ loginPage }) => {
  55  | 
  56  |         await loginPage.login(
  57  |             testData.invalid.username,
  58  |             testData.valid.password
  59  |         );
  60  | 
  61  |         expect(await loginPage.getLoginErrorMessage()).toBe(
  62  |             'Your email or password is incorrect!'
  63  |         );
  64  | 
  65  |     });
  66  | 
  67  |     //============== TC05 - Invalid Username And Password ==============//
  68  | 
  69  |     test('TC05 - Verify Login With Invalid Username And Password', async ({ loginPage }) => {
  70  | 
  71  |         await loginPage.login(
  72  |             testData.invalid.username,
  73  |             testData.invalid.password
  74  |         );
  75  | 
  76  |         expect(await loginPage.getLoginErrorMessage()).toBe(
  77  |             'Your email or password is incorrect!'
  78  |         );
  79  | 
  80  |     });
  81  | 
  82  |     //============== TC06 - Blank Email And Password ==============//
  83  | 
  84  |     test('TC06 - Verify Login With Blank Email And Password', async ({ loginPage }) => {
  85  | 
  86  |         await loginPage.enterEmail('');
  87  |         await loginPage.enterPassword('');
  88  | 
  89  |         await loginPage.clickLoginButton();
  90  | 
  91  |         expect(await loginPage.isLoggedInUserVisible()).toBeFalsy();
  92  | 
  93  |     });
  94  | 
  95  |     //============== TC07 - Verify Logout ==============//
  96  | 
  97  |     test('TC07 - Verify User Can Logout Successfully', async ({ loginPage }) => {
  98  | 
  99  |         await loginPage.login(
  100 |             testData.valid.username,
  101 |             testData.valid.password
  102 |         );
  103 | 
  104 |         expect(await loginPage.isLoggedInUserVisible()).toBeTruthy();
  105 | 
  106 |         await loginPage.clickLogoutButton();
  107 | 
  108 |         expect(await loginPage.isLoggedInUserVisible()).toBeFalsy();
  109 | 
  110 |     });
  111 | 
  112 | });
  113 | 
```