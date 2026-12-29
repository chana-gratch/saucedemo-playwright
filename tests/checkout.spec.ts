import { expect, loggedInTest as test } from '../fixtures/test';
import { PRODUCTS } from '../test-data/products';

test('completes a purchase end to end', async ({ inventoryPage, cartPage, checkoutPage }) => {
  const products = [PRODUCTS.backpack, PRODUCTS.bikeLight];
  let expectedTotal = 0;

  await test.step('add products to the cart', async () => {
    await inventoryPage.goto();
    for (const product of products) {
      expectedTotal += await inventoryPage.getPrice(product);
      await inventoryPage.addToCart(product);
    }
    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText(products);
  });

  await test.step('fill in customer details', async () => {
    await cartPage.checkout();
    await checkoutPage.fillDetails('Test', 'User', '12345');
    await checkoutPage.continue();
  });

  await test.step('overview shows the chosen products and the correct item total', async () => {
    await expect(checkoutPage.itemNames).toHaveText(products);
    // toBeCloseTo avoids floating point noise when adding decimal prices.
    expect(await checkoutPage.getItemTotal()).toBeCloseTo(expectedTotal, 2);
  });

  await test.step('finish the order', async () => {
    await checkoutPage.finish();
    await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
  });
});
