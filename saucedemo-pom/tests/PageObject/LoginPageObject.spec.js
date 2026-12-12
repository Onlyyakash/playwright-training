import { BaseClass } from "../BaseLibrary/BaseClass.spec";

export class LoginPage extends BaseClass{
/**
 * @param {import('playwright').Page} page
 * @param {import('playwright').expect} expect
 */

constructor(page,expect){
    super (page,expect);
    this.username=this.page.locator("//input[@id='user-name']");
    this.password=this.page.locator("//input[@id='password']");
    this.loginbutton=this.page.locator("//input[@id='login-button']");

}
}