import { Locator,Page } from "@playwright/test";

export class LoginPage{

readonly txtUserName:Locator;
readonly txtPassword:Locator;
readonly btnLogin:Locator;
readonly page:Page;

constructor(page:Page){
this.page = page;
this.txtUserName = page.locator('[data-test="username"]');
this.txtPassword = page.locator('[data-test="password"]');
this.btnLogin = page.locator('[data-test="login-button"]');
}

/**
 * For Login to the Application
 * @param username 
 * @param password 
 */
async loginToApplication(username:string,password:string){
    await this.page.goto("https://www.saucedemo.com/");
    await this.txtUserName.fill(username);
    await this.txtPassword.fill(password);
    await this.btnLogin.click();
}

}