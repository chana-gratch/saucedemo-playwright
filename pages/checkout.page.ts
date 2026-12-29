import type { Locator, Page } from '@playwright/test';
import { parsePrice } from '../utils/price';

/** Covers the three checkout screens: customer details, overview and confirmation. */
export class CheckoutPage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly itemNames: Locator;
  readonly itemTotal: Locator;
  readonly finishButton: Locator;
  readonly confirmationHeader: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemTotal = page.getByTestId('subtotal-label');
    this.finishButton = page.getByTestId('finish');
    this.confirmationHeader = page.getByTestId('complete-header');
  }

  async goto() {
    await this.page.goto('/checkout-step-one.html');
  }

  async fillDetails(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async getItemTotal(): Promise<number> {
    return parsePrice(await this.itemTotal.innerText());
  }

  async finish() {
    await this.finishButton.click();
  }
}
