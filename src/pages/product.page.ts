import { Page, Locator } from '@playwright/test'

export class ProductPage {
    readonly page: Page;
    readonly cartBadge: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    async addProductToCart(productName: String) {
        const productBtn = this.page.locator(`.inventory_item:has-text("${productName}") .btn_inventory`).first();
        await productBtn.click();
    }

    async getCartBadgeCount() {
        if (await this.cartBadge.isVisible()) {
            return await this.cartBadge.textContent();
        }
        return '0';
    }

    async navigateToCart() {
        await this.page.locator('.shopping_cart_link').click();
    }
}