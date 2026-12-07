
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

    //============== Login Locators ==============//

    private readonly loginHeading: Locator;
    private readonly emailInput: Locator;
  private   readonly passwordInput: Locator;
   private  readonly loginButton: Locator;
   private  readonly loginErrorMessage: Locator;

    //============== Signup Locators ==============//

   private  readonly signupHeading: Locator;
   private  readonly signupNameInput: Locator;
    private readonly signupEmailInput: Locator;
   private  readonly signupButton: Locator;
    private readonly signupErrorMessage: Locator;

    //============== Logged In User Locators ==============//

    private readonly loggedInUser: Locator;
    private readonly logoutButton: Locator;
    private readonly deleteAccountButton: Locator;

    constructor(page: Page) {
        super(page);

        // Login
        this.loginHeading =page.getByRole('link', { name: 'Signup / Login' })
      
        this.emailInput = page.locator("//input[@data-qa='login-email']");

        this.passwordInput =page.getByPlaceholder('Password')

        this.loginButton = page.getByRole('button', { name: 'Login' })

        this.loginErrorMessage =page.getByText('Your email or password is incorrect!')

        // Signup
        this.signupHeading = page.locator('.signup-form h2');

        this.signupNameInput = page.locator(
            'form[action="/signup"] input[name="name"]'
        );

        this.signupEmailInput = page.locator(
            'form[action="/signup"] input[name="email"]'
        );

        this.signupButton = page.locator(
            'form[action="/signup"] button[type="submit"]'
        );

        this.signupErrorMessage = page.locator(
            'form[action="/signup"] p'
        );

        // Logged In User
        this.loggedInUser = page.locator(
            'li:has-text("Logged in as")'
        );

        this.logoutButton = page.locator(
            'a[href="/logout"]'
        );

        this.deleteAccountButton = page.locator(
            'a[href="/delete_account"]'
        );
    }


    //============== Login Actions ==============//

    async enterEmail(email: string): Promise<void> {
        await this.fill(
            this.emailInput,
            email,
            'Login Email'
        );
    }

    async enterPassword(password: string): Promise<void> {
        await this.fill(
            this.passwordInput,
            password,
            'Login Password'
        );
    }

    async clickLoginButton(): Promise<void> {
        await this.click(
            this.loginButton,
            'Login Button'
        );
    }

    async login(email: string, password: string): Promise<void> {
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

    //============== Signup Actions ==============//

    async enterSignupName(name: string): Promise<void> {
        await this.fill(
            this.signupNameInput,
            name,
            'Signup Name'
        );
    }

    async enterSignupEmail(email: string): Promise<void> {
        await this.fill(
            this.signupEmailInput,
            email,
            'Signup Email'
        );
    }

    async clickSignupButton(): Promise<void> {
        await this.click(
            this.signupButton,
            'Signup Button'
        );
    }

    async signup(name: string, email: string): Promise<void> {
        await this.enterSignupName(name);
        await this.enterSignupEmail(email);
        await this.clickSignupButton();
    }

    //============== Validation Methods ==============//

    async isLoginHeadingVisible(): Promise<boolean> {
        return await this.isVisible(
            this.loginHeading,
            'Login Heading'
        );
    }

    async isSignupHeadingVisible(): Promise<boolean> {
        return await this.isVisible(
            this.signupHeading,
            'Signup Heading'
        );
    }

    async getLoginErrorMessage(): Promise<string> {
        return await this.getText(
            this.loginErrorMessage,
            'Login Error Message'
        );
    }

    async getSignupErrorMessage(): Promise<string> {
        return await this.getText(
            this.signupErrorMessage,
            'Signup Error Message'
        );
    }

    async isLoggedInUserVisible(): Promise<boolean> {
        return await this.isVisible(
            this.loggedInUser,
            'Logged In User'
        );
    }

    //============== Logout ==============//

    async clickLogoutButton(): Promise<void> {
        await this.click(
            this.logoutButton,
            'Logout Button'
        );
    }

    //============== Delete Account ==============//

    async clickDeleteAccountButton(): Promise<void> {
        await this.click(
            this.deleteAccountButton,
            'Delete Account Button'
        );
    }
}
