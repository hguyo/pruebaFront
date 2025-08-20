import { Given, When, Then } from '../util/playwright-bdd';
import { expect, Page } from '@playwright/test';
import { CartSaucedemoPage } from '../pages/cartSaucedemo.page';
import { LoginSaucedemoPage } from '../pages/loginSaucedemo.page';

let cartSaucedemoPage: CartSaucedemoPage;

Given('que seleccione un producto en el inventario de SauceDemo', async ({ page }: { page: Page }) => {
  const loginSaucedemoPage = new LoginSaucedemoPage(page);
  await loginSaucedemoPage.navigateToUrl('https://www.saucedemo.com/');
  await loginSaucedemoPage.login('standard_user', 'secret_sauce');
  cartSaucedemoPage = new CartSaucedemoPage(page);
  await cartSaucedemoPage.addFirstProductToCart();
});

When('hago clic en el icono del carrito', async ({ page }: { page: Page }) => {
  cartSaucedemoPage = new CartSaucedemoPage(page);
  await cartSaucedemoPage.goToCart();
});

Then('debería ver los artículos en mi carrito', async ({ page }: { page: Page }) => {
  cartSaucedemoPage = new CartSaucedemoPage(page);
  const cartItems = await cartSaucedemoPage.getCartItems();
  expect(cartItems.length).toBeGreaterThan(0);
});
