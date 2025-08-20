import { Page } from '@playwright/test';
import { LoginSaucedemo } from '../locators/loginSaucedemo.locator';

export class LoginSaucedemoPage {

	readonly loginLocator: LoginSaucedemo;
	readonly page: Page;

	constructor( page: Page) {
		this.page = page;
		this.loginLocator = new LoginSaucedemo(page);
	}

	async navigateToUrl(url: string) {
		await this.page.goto(url);
	}

	async login(username: string, password: string) {
		await this.loginLocator.usernameInput.fill(username);
		await this.loginLocator.passwordInput.fill(password);
		await this.loginLocator.loginButton.click();
		console.log("aca", username, password);
	}
}
