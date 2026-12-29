import type { Locator, Page } from '@playwright/test';
import { parsePrice } from '../utils/price';

export class InventoryPage {
  readonly title: Locator;
  readonly items: Locator;
  readonly itemImages: Locator;
  readonly sortDropdown: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.itemImages = this.items.getByRole('img');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async goto() {
    await this.page.goto('/inventory.html');
  }

  item(name: string): Locator {
    return this.items.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(name, { exact: true }),
    });
  }

  async addToCart(name: string) {
    await this.item(name).getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeFromCart(name: string) {
    await this.item(name).getByRole('button', { name: 'Remove' }).click();
  }

  async sortBy(label: string) {
    await this.sortDropdown.selectOption({ label });
  }

  async getPrice(name: string): Promise<number> {
    return parsePrice(await this.item(name).getByTestId('inventory-item-price').innerText());
  }

  async getAllPrices(): Promise<number[]> {
    const texts = await this.items.getByTestId('inventory-item-price').allInnerTexts();
    return texts.map(parsePrice);
  }

  async getImageSources(): Promise<(string | null)[]> {
    return this.itemImages.evaluateAll((images) => images.map((image) => image.getAttribute('src')));
  }

  async openCart() {
    await this.cartLink.click();
  }
}
