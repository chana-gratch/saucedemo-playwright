import { expect, test } from '../fixtures/test';
import { PASSWORD, USERS } from '../test-data/users';

/**
 * These tests assert the CORRECT behaviour, which problem_user breaks.
 * test.fail() marks the assertion after it as a known bug: the suite stays green
 * while the bug exists, and turns red once it is fixed.
 * It is called right before that assertion, so a failure in any earlier step is still reported.
 */
test.describe('Known bugs of problem_user', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.problem, PASSWORD);
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('every product has its own image', async ({ inventoryPage }) => {
    await expect(inventoryPage.itemImages).toHaveCount(6);
    const sources = await inventoryPage.getImageSources();

    test.fail(true, 'Bug: all products show the same image');
    expect(new Set(sources).size).toBe(sources.length);
  });

  test('sorting by price changes the product order', async ({ inventoryPage }) => {
    const expected = (await inventoryPage.getAllPrices()).sort((a, b) => a - b);
    await inventoryPage.sortBy('Price (low to high)');

    test.fail(true, 'Bug: sorting has no effect');
    await expect.poll(() => inventoryPage.getAllPrices()).toEqual(expected);
  });

  test('checkout form keeps the last name', async ({ checkoutPage }) => {
    await checkoutPage.goto();
    await checkoutPage.fillDetails('Test', 'User', '12345');
    await expect(checkoutPage.postalCodeInput).toHaveValue('12345');

    test.fail(true, 'Bug: typing a last name overwrites the first name instead');
    await expect(checkoutPage.lastNameInput).toHaveValue('User');
  });
});
