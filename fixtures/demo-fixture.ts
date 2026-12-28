import {test as base} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';


type PageFixture = {
    loginPageFix : LoginPage;
    productPageFix: ProductsPage;
    cartPageFix:CartPage;
    checkoutPageFix:CheckoutPage;
    checkoutOverviewPageFix:CheckoutOverviewPage;
}

export const test = base.extend<PageFixture>({

    loginPageFix: async({page},use)=>{
        const loginPageObj = new LoginPage(page);
        await use(loginPageObj);
    },

    productPageFix: async ({page},use)=>{
        const productPageObj = new ProductsPage(page);
        await use(productPageObj);
    },

    cartPageFix: async({page},use)=>{
        const cartPageObj = new CartPage(page);
        await use(cartPageObj);
    },
    
    checkoutPageFix: async({page},use)=>{
        await use(new CheckoutPage(page));
    },

    checkoutOverviewPageFix: async({page},use)=>{
        await use(new CheckoutOverviewPage(page));
    },


})

export { expect } from '@playwright/test';