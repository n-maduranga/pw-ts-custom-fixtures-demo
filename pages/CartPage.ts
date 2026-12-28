import { Locator, Page } from "@playwright/test";

export class CartPage{

    readonly page:Page;
    readonly btnCheckout:Locator;

    constructor(page:Page){
        this.page = page;
        this.btnCheckout = page.locator("#checkout");
    }

    async doCheckout(){
       await this.btnCheckout.click();
    }
}