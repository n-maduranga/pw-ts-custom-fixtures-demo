import { Page, Locator } from '@playwright/test';

export class CheckoutOverviewPage {

    page: Page;
    productName: Locator;
    productPrice: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productName = page.locator('.inventory_item_name');
        this.productPrice = page.locator('.inventory_item_price');
    }
}