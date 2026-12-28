import { test, expect } from '../fixtures/demo-fixture';

test('Verify Checkout flow with custom fixture',async({loginPageFix,
    productPageFix,cartPageFix,checkoutPageFix,checkoutOverviewPageFix})=>{
   
    await loginPageFix.loginToApplication("standard_user","secret_sauce");
    await productPageFix.addToCart();
    await cartPageFix.doCheckout();
    await checkoutPageFix.submitCheckoutInfor("ABC","CDF","12ab");
    await expect(checkoutOverviewPageFix.productName)
        .toHaveText('Sauce Labs Backpack');

    await expect(checkoutOverviewPageFix.productPrice)
        .toHaveText('$29.99')

})