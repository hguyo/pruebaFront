import { Given, When, Then } from '../util/playwright-bdd';
import { expect, Page } from '@playwright/test';
import { LoginSaucedemoPage } from '../pages/loginSaucedemo.page';

let loginSaucedemoPage: LoginSaucedemoPage;

Given('que estoy en la página de inicio de sesión de SauceDemo', async ({ page }: { page: Page }) => {
  loginSaucedemoPage = new LoginSaucedemoPage(page);
  await loginSaucedemoPage.navigateToUrl('https://www.saucedemo.com/');
});

When('ingreso el usuario erroneo {string} y la contraseña {string}', async ({ page }: { page: Page }, username: string, password: string) => {
  await loginSaucedemoPage.login(username, password);
});

Then('debería ver un mensaje de error de login', async ({ page }: { page: Page }) => {
  const errorMessage = page.locator('[data-test="error"]');
  await expect(errorMessage).toBeVisible();
  await expect(errorMessage).toContainText('Epic sadface'); 
});