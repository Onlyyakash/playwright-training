
import { BaseClass } from '../BaseLibrary/BaseClass.spec';

export class LoginPage extends BaseClass{
    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').Expect} expect
     */
    constructor(page, expect) {
        super(page, expect);
        this.username = this.page.locator("//input[@name='username']");
        this.password = this.page.locator("//input[@name='password']");
        this.login_button = this.page.locator("//button[@type='submit']");
        
    }
}