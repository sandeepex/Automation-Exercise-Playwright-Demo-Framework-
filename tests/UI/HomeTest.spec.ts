
import { test, expect } from '../../fixtures/BaseFixture';
import { ENV } from '../../config/env';

test.describe('Automation Exercise - Home Page Test Suite', () => {

    // ==================== Navigate to Home Page ==================== //

    test.beforeEach(async ({ homePage }) => {

        await homePage.openHomePage(ENV.BASE_URL);

    });

    // ==================== TC01 - Verify Home Page ==================== //

    test('TC01 - Verify Home Page URL and Title', async ({ page }) => {

        await expect(page).toHaveURL(ENV.BASE_URL);
        await expect(page).toHaveTitle(/Automation Exercise/);

    });

    // ==================== TC02 - Verify Logo ==================== //

    test('TC02 - Verify Website Logo Visibility', async ({ homePage }) => {

        await expect(homePage.logo).toBeVisible();

    });

    // ==================== TC03 - Verify Navigation Links ==================== //

    test('TC03 - Verify All Navigation Links Visibility', async ({ homePage }) => {

        await expect(homePage.homeLink).toBeVisible();
        await expect(homePage.productsLink).toBeVisible();
        await expect(homePage.cartLink).toBeVisible();
        await expect(homePage.signupLoginLink).toBeVisible();
        await expect(homePage.testCasesLink).toBeVisible();
        await expect(homePage.apiTestingLink).toBeVisible();
        await expect(homePage.videoTutorialsLink).toBeVisible();
        await expect(homePage.contactUsLink).toBeVisible();

    });

    // ==================== TC04 - Verify Slider ==================== //

    test('TC04 - Verify Home Page Slider Visibility', async ({ homePage }) => {

        await expect(homePage.slider).toBeVisible();

    });

    // ==================== TC05 - Verify Features Items ==================== //

    test('TC05 - Verify Features Items Heading', async ({ homePage }) => {

        await expect(homePage.featuresItems).toBeVisible();

    });

    // ==================== TC06 - Verify Category Section ==================== //

    test('TC06 - Verify Category Section Visibility', async ({ homePage }) => {

        await expect(homePage.categorySection).toBeVisible();

    });

    // ==================== TC07 - Verify Brands Section ==================== //

    test('TC07 - Verify Brands Section Visibility', async ({ homePage }) => {

        await expect(homePage.brandsSection).toBeVisible();

    });

    // ==================== TC08 - Verify Subscription Section ==================== //

    test('TC08 - Verify Subscription Section Visibility', async ({ homePage }) => {

        await homePage.scrollToElement(
            homePage.subscriptionHeading,
            'Subscription Heading'
        );

        await expect(homePage.subscriptionHeading).toBeVisible();
        await expect(homePage.subscriptionEmail).toBeVisible();
        await expect(homePage.subscribeButton).toBeVisible();

    });

    // ==================== TC09 - Verify Subscription ==================== //

    test('TC09 - Verify Subscription With Valid Email', async ({ homePage }) => {

        await homePage.subscribe('testqa2026@gmail.com');

        await expect(homePage.subscriptionSuccess).toBeVisible();

    });

    // ==================== TC10 - Verify Footer ==================== //

    test('TC10 - Verify Footer Visibility', async ({ homePage }) => {

        await expect(homePage.footer).toBeVisible();

    });

    // ==================== TC11 - Navigate to Products ==================== //

    test('TC11 - Verify Navigation to Products Page', async ({ homePage, page }) => {

        await homePage.navigateToProducts();

        await expect(page).toHaveURL(/products/);

    });

    // ==================== TC12 - Navigate to Cart ==================== //

    test('TC12 - Verify Navigation to Cart Page', async ({ homePage, page }) => {

        await homePage.navigateToCart();

        await expect(page).toHaveURL(/view_cart/);

    });

    // ==================== TC13 - Navigate to Login ==================== //

    test('TC13 - Verify Navigation to Login Page', async ({ homePage, page }) => {

        await homePage.navigateToLogin();

        await expect(page).toHaveURL(/login/);

    });

    // ==================== TC14 - Navigate to Test Cases ==================== //

    test('TC14 - Verify Navigation to Test Cases Page', async ({ homePage, page }) => {

        await homePage.navigateToTestCases();

        await expect(page).toHaveURL(/test_cases/);

    });

    // ==================== TC15 - Navigate to API Testing ==================== //

    test('TC15 - Verify Navigation to API Testing Page', async ({ homePage, page }) => {

        await homePage.navigateToApiTesting();

        await expect(page).toHaveURL(/api_list/);

    });

    // ==================== TC16 - Navigate to Video Tutorials ==================== //

    test('TC16 - Verify Navigation to Video Tutorials Page', async ({ homePage, page }) => {

        await homePage.navigateToVideoTutorials();

        await expect(page).toHaveURL(/youtube/);

    });

    // ==================== TC17 - Navigate to Contact Us ==================== //

    test('TC17 - Verify Navigation to Contact Us Page', async ({ homePage, page }) => {

        await homePage.navigateToContactUs();

        await expect(page).toHaveURL(/contact_us/);

    });

});
