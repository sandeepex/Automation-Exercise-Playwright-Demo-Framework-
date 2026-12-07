
import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    // ==================== LOCATORS ====================

   private readonly logo = this.page.locator('.logo');

   private readonly homeLink = this.page.getByRole('link', { name: 'Home' });
    private readonly productsLink = this.page.getByRole('link', { name: 'Products' });
    private readonly cartLink = this.page.getByRole('link', { name: 'Cart' });
    private readonly signupLoginLink = this.page.getByRole('link', { name: 'Signup / Login' });
    private readonly testCasesLink = this.page.getByRole('link', { name: 'Test Cases' });
    private readonly apiTestingLink = this.page.getByRole('link', { name: 'API Testing' });
    private readonly videoTutorialsLink = this.page.getByRole('link', { name: 'Video Tutorials' });
    private readonly contactUsLink = this.page.getByRole('link', { name: 'Contact Us' });

    private readonly slider = this.page.locator("div[id='slider-carousel'] div[class='carousel-inner']");
    private readonly featuresItems = this.page.getByRole('heading', { name: 'Features Items' });
    private readonly categorySection = this.page.locator('.category-products');
    private readonly brandsSection = this.page.locator('.brands_products');

    private readonly subscriptionHeading = this.page.getByRole('heading', { name: 'Subscription' });
    private readonly subscriptionEmail = this.page.locator('#susbscribe_email');
    private readonly subscribeButton = this.page.locator('#subscribe');
    private readonly subscriptionSuccess = this.page.locator('.alert-success');

    private readonly footer = this.page.locator('#footer');

    constructor(page: Page) {
        super(page);
    }

    // ==================== PAGE ACTIONS ====================

    async openUrl(url: string) {
        await this.goto(url);
    }

    async navigateToProducts() {
        await this.click(this.productsLink, 'Products Link');
    }

    async navigateToCart() {
        await this.click(this.cartLink, 'Cart Link');
    }

    async navigateToLogin() {
        await this.click(this.signupLoginLink, 'Signup/Login Link');
    }

    async navigateToTestCases() {
        await this.click(this.testCasesLink, 'Test Cases Link');
    }

    async navigateToApiTesting() {
        await this.click(this.apiTestingLink, 'API Testing Link');
    }

    async navigateToVideoTutorials() {
        await this.click(this.videoTutorialsLink, 'Video Tutorials Link');
    }

    async navigateToContactUs() {
        await this.click(this.contactUsLink, 'Contact Us Link');
    }

    async subscribe(email: string) {  
        await this.scrollToElement(this.subscriptionHeading, 'Subscription Heading');
        await this.fill(this.subscriptionEmail, email, 'Subscription Email');
        await this.click(this.subscribeButton, 'Subscribe Button');
    }
}
