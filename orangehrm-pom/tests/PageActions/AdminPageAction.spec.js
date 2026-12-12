import { AdminPage } from "../PageObject/AdminPageObject.spec";

export class AdminPageAction extends AdminPage {

    constructor(page, expect) {
        super(page, expect);
    }

    
    async clickonadminbutton() {
        await this.adminbutton.click();
    }

    
    async enteradminusername(username) {
        await this.adminusername.fill(username);
    }

    
    async clickonsearchbutton() {
        await this.searchbutton.click();
    }

}



