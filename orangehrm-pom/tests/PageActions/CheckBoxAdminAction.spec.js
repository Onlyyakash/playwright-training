import { CheckBoxAdminObject } from '../PageObject/CheckBoxAdminObject.spec.js';

export class CheckBoxAdminAction extends CheckBoxAdminObject {
    constructor(page, expect) {
        super(page, expect);
    }

    async clickonadminbutton() {
        await this.adminbutton.click();
        await this.expect(this.page).toHaveURL(/viewSystemUsers/);
    }

    async addessuser(username, password) {
        await this.addbutton.click();

        await this.adminuserrole.click();
        await this.dropdownoption('ESS').click();

        await this.adminemployeename.fill('a');
        await this.employeenameoption.click();

        await this.adminstatus.click();
        await this.dropdownoption('Enabled').click();

        await this.adminusername.fill(username);
        await this.password.fill(password);
        await this.confirmpassword.fill(password);

        await this.savebutton.click();
        await this.expect(this.successtoast).toBeVisible();
        await this.expect(this.page).toHaveURL(/viewSystemUsers/);
    }

    async searchuser(username) {
        await this.adminusername.fill(username);
        await this.searchbutton.click();
        await this.expect(this.tablerows).toHaveCount(1);
        await this.expect(this.tablerows.first()).toContainText(username);
    }

    async selectfirstcheckbox() {
        await this.tablerows.first().locator("input[type='checkbox']").check({ force: true });
        await this.expect(this.deleteselectedbutton).toBeVisible();
    }

    async clickdeleteselected() {
        await this.deleteselectedbutton.click();
    }

    async confirmdelete() {
        await this.yesdeletebutton.click();
        await this.expect(this.successtoast).toBeVisible();
    }

    async verifyuserdeleted(username) {
        await this.adminusername.fill(username);
        await this.searchbutton.click();
        await this.expect(this.norecordsfound).toBeVisible();
    }
}