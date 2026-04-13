import { test, expect } from '@playwright/test'
import { LoginPage } from '../src/pages/login.page'
import { ProductPage } from '../src/pages/product.page'
import { CheckoutPage } from '../src/pages/checkout.page' 
import testData from '../data/ui-test-data.json';

test.describe('End-to-End Checkout Journey', () => {
 for (const data of testData) {
    test(`Scenario: ${data.scenario}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      const productPage = new ProductPage(page);
      const checkoutPage = new CheckoutPage(page);

      await loginPage.navigate();
      await loginPage.login(data.username, data.password);

      // --- STRATEGI PRO: RACE CONDITION VALIDATION ---
      // Kita tunggu sampai SALAH SATU dari dua elemen ini muncul
      await Promise.race([
        page.waitForURL(/.*inventory.html/),
        loginPage.errorMessage.waitFor({ state: 'visible' })
      ]);

      // Sekarang kita cek: Kita ada di halaman mana?
      if (page.url().includes('inventory.html')) {
        
        // --- HAPPY PATH ---
        console.log(`✅ Login Success for: ${data.scenario}`);
        await productPage.addProductToCart(data.productName);
        expect(await productPage.getCartBadgeCount()).toBe('1');

        await productPage.navigateToCart();
        await page.locator('[data-test="checkout"]').click();
        
        // Guard untuk halaman checkout
        await page.waitForURL(/.*checkout-step-one.html/);

        await checkoutPage.fillCheckoutInformation(data.firstName, data.lastName, data.zipCode);
        await checkoutPage.finishOrder();

        const completionText = await checkoutPage.getOrderCompletionText();
        expect(completionText).toContain(data.expectedStatus);

      } else {
        // --- NEGATIVE PATH ---
        console.log(`❌ Login Failed for: ${data.scenario} (As Expected)`);
        const error = await loginPage.getErrorMessage();
        expect(error).toContain(data.expectedStatus);
      }
    });
  }
});