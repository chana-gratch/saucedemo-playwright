import { expect, test } from '../fixtures/test';
import { PASSWORD, USERS } from '../test-data/users';

const failedLogins = [
  {
    name: 'locked out user',
    username: USERS.lockedOut,
    password: PASSWORD,
    error: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    name: 'wrong password',
    username: USERS.standard,
    password: 'wrong_password',
    error: 'Epic sadface: Username and password do not match any user in this service',
  },
  {
    name: 'empty fields',
    username: '',
    password: '',
    error: 'Epic sadface: Username is required',
  },
  {
    name: 'empty password',
    username: USERS.standard,
    password: '',
    error: 'Epic sadface: Password is required',
  },
];

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard, PASSWORD);

    await expect(page).toHaveURL('/inventory.html');
    await expect(inventoryPage.title).toHaveText('Products');
  });

  for (const { name, username, password, error } of failedLogins) {
    test(`login fails: ${name}`, async ({ page, loginPage }) => {
      await loginPage.login(username, password);

      await expect(loginPage.errorMessage).toHaveText(error);
      await expect(page).toHaveURL('/');
    });
  }
});
