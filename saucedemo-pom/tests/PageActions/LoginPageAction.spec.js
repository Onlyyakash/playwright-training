import { LoginPage } from "../PageObject/LoginPageObject.spec";

export class LoginAction extends LoginPage{

    /**
     *  @param {import('playwright').Page} page
     *      @param {import('playwright').expect} expect
     * 
     */

    constructor(page,expect){
        super(page,expect);

    }

    async enterUsername(username){
        // await this.username.scrollIntoViewIfNeeded();
        await this.username.fill(username);
    }

    async enterPassword(password){
        // await this.password.scrollIntoViewIfNeeded();
        await this.password.fill(password);
    }
    async clickOnLoginButton(){
        await this.loginbutton.click();
    }
     async waitforsometime(seconds){
        await this.page.waitForTimeout(seconds*1000);
    }
}