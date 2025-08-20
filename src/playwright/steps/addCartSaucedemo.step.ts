import { Given, When, Then } from '../util/playwright-bdd';
import { expect, Page } from '@playwright/test';
import { CartSaucedemoPage } from '../pages/cartSaucedemo.page';
import { LoginSaucedemoPage } from '../pages/loginSaucedemo.page';

let cartSaucedemoPage: CartSaucedemoPage;

Given('que estoy en el inventario de productos de SauceDemo', async ({ page }: { page: Page }) => {
  const loginSaucedemoPage = new LoginSaucedemoPage(page);
  await loginSaucedemoPage.navigateToUrl('https://www.saucedemo.com/');
  await loginSaucedemoPage.login('standard_user', 'secret_sauce');
});

When('selecciono un producto', async ({ page }: { page: Page }) => {
  cartSaucedemoPage = new CartSaucedemoPage(page);
  await cartSaucedemoPage.addFirstProductToCart();
});

Then('el contador del carrito debe mostrar uno', async ({ page }: { page: Page }) => {
  const cartCount = await cartSaucedemoPage.getCartCount();
  expect(cartCount).toBe("1");
});