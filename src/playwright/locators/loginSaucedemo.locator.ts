import { Page } from "@playwright/test";
 
export class LoginSaucedemo {
    readonly page: Page;
   
    constructor(page: Page) {
        this.page = page;
    }

    get usernameInput() {
        return this.page.locator('#user-name');
    }

    get passwordInput() {
        return this.page.locator('#password');
    }

    get loginButton() {
        return this.page.locator('#login-button');
    }

    get errorMessage() {
        return this.page.locator('.error-message-container');
    }
}