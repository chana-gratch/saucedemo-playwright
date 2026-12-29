import { test as base, expect, selectors, type BrowserContextOptions } from '@playwright/test';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { InventoryPage } from '../pages/inventory.page';
import { LoginPage } from '../pages/login.page';
import { PASSWORD, USERS } from '../test-data/users';

type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

type StorageState = BrowserContextOptions['storageState'];

/** Starts logged out, with the page objects ready to use. */
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
});

/** Starts already logged in as standard_user, through storageState. */
export const loggedInTest = test.extend<{}, { standardUserState: StorageState }>({
  // Worker scope: log in through the UI once per worker, not once per test.
  standardUserState: [
    async ({ browser }, use, workerInfo) => {
      // The config's testIdAttribute is only applied per test, after worker fixtures run.
      selectors.setTestIdAttribute('data-test');
      const page = await browser.newPage({ baseURL: workerInfo.project.use.baseURL });
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.login(USERS.standard, PASSWORD);
      await expect(new InventoryPage(page).title).toHaveText('Products');
      const state = await page.context().storageState();
      await page.close();
      await use(state);
    },
    { scope: 'worker' },
  ],
  // Override the built-in option, so every test's context starts with this state.
  storageState: async ({ standardUserState }, use) => use(standardUserState),
});

export { expect };
