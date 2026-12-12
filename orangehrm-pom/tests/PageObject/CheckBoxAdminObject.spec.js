import { AdminPage } from './AdminPageObject.spec.js';

export class CheckBoxAdminObject extends AdminPage {
    constructor(page, expect) {
        super(page, expect);

        this.addbutton = this.page.locator("//button[normalize-space()='Add']");
        this.employeenameoption = this.page.getByRole('option').filter({ hasNotText: 'Searching' }).first();
        this.password = this.page.locator("//label[text()='Password']//parent::div//following-sibling::div//input");
        this.confirmpassword = this.page.locator("//label[text()='Confirm Password']//parent::div//following-sibling::div//input");
        this.savebutton = this.page.locator("//button[@type='submit']");

        this.tablerows = this.page.locator(".oxd-table-body .oxd-table-row");
        this.deleteselectedbutton = this.page.locator("//button[normalize-space()='Delete Selected']");
        this.yesdeletebutton = this.page.locator("//button[normalize-space()='Yes, Delete']");
        this.successtoast = this.page.locator(".oxd-toast-content--success");
        this.norecordsfound = this.page.getByText('No Records Found').first();
    }

    dropdownoption(text) {
        return this.page.locator(`//div[@role='option']//span[text()='${text}']`);
    }
}