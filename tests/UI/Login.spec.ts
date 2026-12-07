
import { test, expect } from '../../fixtures/BaseFixture';
import testData from '../../test-data/testData.json';

test.describe('Automation Exercise - Login Test Suite', () => {

    //============== Navigate to Login Page ==============//

    test.beforeEach(async ({ homePage }) => {

        await homePage.openUrl(testData.environment.baseURL);
        await homePage.navigateToLogin();

    });

    //============== TC01 - Verify Login Page ==============//

    test('TC01 - Verify Login Page Visibility', async ({ loginPage }) => {

        expect(await loginPage.isLoginHeadingVisible()).toBeTruthy();

    });

    //============== TC02 - Valid Login ==============//

    test('TC02 - Verify Login With Valid Credentials', async ({ loginPage }) => {

        await loginPage.login(
            testData.valid.username,
            testData.valid.password
        );

        expect(await loginPage.isLoggedInUserVisible()).toBeTruthy();

    });

    //============== TC03 - Invalid Password ==============//

    test('TC03 - Verify Login With Invalid Password', async ({ loginPage }) => {

        await loginPage.login(
            testData.valid.username,
            testData.invalid.password
        );

        expect(await loginPage.getLoginErrorMessage()).toBe(
            'Your email or password is incorrect!'
        );

    });

    //============== TC04 - Invalid Username ==============//

    test('TC04 - Verify Login With Invalid Username', async ({ loginPage }) => {

        await loginPage.login(
            testData.invalid.username,
            testData.valid.password
        );

        expect(await loginPage.getLoginErrorMessage()).toBe(
            'Your email or password is incorrect!'
        );

    });

    //============== TC05 - Invalid Username And Password ==============//

    test('TC05 - Verify Login With Invalid Username And Password', async ({ loginPage }) => {

        await loginPage.login(
            testData.invalid.username,
            testData.invalid.password
        );

        expect(await loginPage.getLoginErrorMessage()).toBe(
            'Your email or password is incorrect!'
        );

    });

    //============== TC06 - Blank Email And Password ==============//

    test('TC06 - Verify Login With Blank Email And Password', async ({ loginPage }) => {

        await loginPage.enterEmail('');
        await loginPage.enterPassword('');

        await loginPage.clickLoginButton();

        expect(await loginPage.isLoggedInUserVisible()).toBeFalsy();

    });

    //============== TC07 - Verify Logout ==============//

    test('TC07 - Verify User Can Logout Successfully', async ({ loginPage }) => {

        await loginPage.login(
            testData.valid.username,
            testData.valid.password
        );

        expect(await loginPage.isLoggedInUserVisible()).toBeTruthy();

        await loginPage.clickLogoutButton();

        expect(await loginPage.isLoggedInUserVisible()).toBeFalsy();

    });

});
