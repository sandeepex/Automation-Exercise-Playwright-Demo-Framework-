
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { HomePage } from '../src/pages/HomePage';

//============== Fixture Interface ==============//

type pages = {
    loginPage: LoginPage;
    homePage: HomePage;
};

//============== Base Fixture ==============//

export const test = base.extend<pages>({

    //============== Login Page Fixture ==============//

    loginPage: async ({ page }, use) => {
     await use(new LoginPage(page));  
    },
     //============== Home Page Fixture ==============//

    homePage: async ({ page }, use) => {
    await use(new HomePage(page));

    },

});

//============== Export Expect ==============//

export { expect };
