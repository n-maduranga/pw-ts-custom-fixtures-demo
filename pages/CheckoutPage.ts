import { Locator, Page } from "@playwright/test";

export class CheckoutPage{

     readonly page:Page;
     readonly txtFirstName:Locator;
     readonly txtLastName:Locator;
     readonly txtzipCode:Locator;
     readonly btnContinue:Locator;

     constructor(page:Page){
        this.page = page;
        this.txtFirstName = page.locator("#first-name");
        this.txtLastName  = page.locator("#last-name");
        this.txtzipCode   = page.locator("#postal-code");
        this.btnContinue = page.locator("#continue");
     }

     async submitCheckoutInfor(FirstName:string,LastName:string,zipcode:string){
       await this.txtFirstName.fill(FirstName);
       await this.txtLastName.fill(LastName);
       await this.txtzipCode.fill(zipcode);
       await this.btnContinue.click();
     }
}