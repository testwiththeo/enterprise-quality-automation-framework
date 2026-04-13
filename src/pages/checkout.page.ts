import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly zipCodeInput: Locator;
    ContinueButton: Locator;
    finishButton: Locator;
    completeHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.zipCodeInput = page.locator('[data-test="postalCode"]');
        this.ContinueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.completeHeader = page.locator('.complete-header');
    }

    async fillCheckoutInformation(first: string, last: string, zip: string) {
        await this.firstNameInput.fill(first);
        await this.lastNameInput.fill(last);
        await this.zipCodeInput.fill(zip);
        await this.ContinueButton.click();
    }

    async finishOrder() {
        await this.finishButton.click();
    }

    async getOrderCompletionText() {
        return await this.completeHeader.textContent();
    }
}