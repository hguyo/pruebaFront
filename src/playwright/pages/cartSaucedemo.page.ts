import { Page } from '@playwright/test';
import { CartSaucedemoLocator } from '../locators/cartSaucedemoLocator.locator';

export class CartSaucedemoPage {
  private locator: CartSaucedemoLocator;

  constructor(private page: Page) {
    this.locator = new CartSaucedemoLocator(page);
  }

  async addFirstProductToCart() {
    await this.locator.addFirstProductToCart();
  }

  async getCartCount() {
    return await this.locator.getCartCount();
  }
  async getCartItems() {
    return await this.locator.getCartItems();
  }
  async goToCart() {
    await this.locator.goToCart();
  }
  async checkout() {
    await this.locator.getButtonCheckout();
  }
  async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
    await this.locator.getFirstName().fill(firstName);
    await this.locator.getLastName().fill(lastName);
    await this.locator.getPostalCode().fill(postalCode);
  }

  async clickContinue() {
    await this.locator.getButtonContinue().click();
  }

  async clickButtonFinalizar() {
    await this.locator.getButtonFinalizar().click();
  }

  async getConfirmationMessage() {
    return await this.locator.getConfirmationMessage();
  }
}