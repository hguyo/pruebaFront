import { Given, When, Then } from '../util/playwright-bdd';
import { expect, Page } from '@playwright/test';
import { CartSaucedemoPage } from '../pages/cartSaucedemo.page';
import { LoginSaucedemoPage } from '../pages/loginSaucedemo.page';

let cartSaucedemoPage: CartSaucedemoPage;

Given('que estoy en el carrito de compras', async ({ page }: { page: Page }) => {
   const loginSaucedemoPage = new LoginSaucedemoPage(page);
   await loginSaucedemoPage.navigateToUrl('https://www.saucedemo.com/');
   await loginSaucedemoPage.login('standard_user', 'secret_sauce');
   cartSaucedemoPage = new CartSaucedemoPage(page);
   await cartSaucedemoPage.addFirstProductToCart();
   await cartSaucedemoPage.goToCart();
   await cartSaucedemoPage.checkout();
});
When('ingreso los valores correspondientes y hago click en continuar', async () => {
   await cartSaucedemoPage.fillCheckoutInformation('John', 'Doe', '12345');
   await cartSaucedemoPage.clickContinue();
});

When('hago clic en el botón de finalizar compra', async () => {
   await cartSaucedemoPage.clickButtonFinalizar();
});

Then('debería ver la página de confirmación de compra', async () => {
   const confirmationMessage = await cartSaucedemoPage.getConfirmationMessage();
   expect(confirmationMessage).toContain('Thank you for your order!');
});
