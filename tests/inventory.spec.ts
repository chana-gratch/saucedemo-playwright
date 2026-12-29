import { expect, loggedInTest as test } from '../fixtures/test';
import { PRODUCTS } from '../test-data/products';

const priceSorts = [
  { label: 'Price (low to high)', compare: (a: number, b: number) => a - b },
  { label: 'Price (high to low)', compare: (a: number, b: number) => b - a },
];

test.describe('Catalog and cart', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
  });

  for (const { label, compare } of priceSorts) {
    test(`sorts products by ${label}`, async ({ inventoryPage }) => {
      await expect(inventoryPage.items).toHaveCount(6);
      const pricesBefore = await inventoryPage.getAllPrices();
      const expected = [...pricesBefore].sort(compare);
      // Guard: if the default order were already sorted, the test would prove nothing.
      expect(pricesBefore).not.toEqual(expected);

      await inventoryPage.sortBy(label);

      await expect.poll(() => inventoryPage.getAllPrices()).toEqual(expected);
    });
  }

  test('cart badge follows adding and removing products', async ({ inventoryPage, cartPage }) => {
    await expect(inventoryPage.cartBadge).toBeHidden();

    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.addToCart(PRODUCTS.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart(PRODUCTS.backpack);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText([PRODUCTS.bikeLight]);
  });
});
