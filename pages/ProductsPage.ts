import { Locator, Page } from "@playwright/test";

export class ProductsPage{

    readonly page:Page;
    readonly linkBackPack:Locator;
    readonly btnShoppingCart:Locator;

    constructor(page:Page){
        this.page = page;
        this.linkBackPack = page.locator("#add-to-cart-sauce-labs-backpack");
        this.btnShoppingCart = page.locator(".shopping_cart_link");
    }
    /**
     * Add products to the cart
     */

    async addToCart(){
        await this.linkBackPack.click();
        await this.btnShoppingCart.click();
    }
}