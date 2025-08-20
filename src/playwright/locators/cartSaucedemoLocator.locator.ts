import { Page } from "@playwright/test";
 
export class CartSaucedemoLocator {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async addFirstProductToCart() {
        await this.page.locator('.inventory_item').first().locator('button').click();
    }

    async goToCart() {
        await this.page.click('.shopping_cart_link');
    }

    async getCartCount() {
        const cartCountText = await this.page.locator('.shopping_cart_badge').innerText();
        return cartCountText;
    }

    async getCartItems() {
        return await this.page.$$('.cart_item');
    }

    async getButtonCheckout() {
        return this.page.locator('#checkout').click();
    }

    getFirstName() {
        return this.page.getByPlaceholder('First Name');
    }

    getLastName() {
        return this.page.getByPlaceholder('Last Name');
    }

    getPostalCode() {
        return this.page.getByPlaceholder('Zip/Postal Code');
    }

    getButtonContinue() {
        return this.page.locator('#continue');
    }

    getButtonFinalizar() {
        return this.page.locator('#finish');
    }
    getConfirmationMessage() {
        return this.page.locator('.complete-header').innerText();
    }
}