import { BaseClass } from '../BaseLibrary/BaseClass.spec';

export class AdminPage extends BaseClass{
    /**
     * @param {import('@playwright/test').Page} page
     * @param {import('@playwright/test').Expect} expect
     */
    constructor(page, expect) {
        super(page, expect);
        this.adminbutton = this.page.locator("//span[text()='Admin']//parent::a//parent::li");
        this.adminusername = this.page.locator("//label[text()='Username']//parent::div//following-sibling::div//input");
        this.adminuserrole = this.page.locator("//label[text()='User Role']//parent::div//following-sibling::div//i");
        this.adminemployeename = this.page.locator("//label[text()='Employee Name']//parent::div//following-sibling::div//input");
        this.adminstatus = this.page.locator("//label[text()='Status']//parent::div//following-sibling::div//i");
        this.searchbutton = this.page.locator("//button[@type='submit']");
        
    }
}

