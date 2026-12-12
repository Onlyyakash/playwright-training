import { test, expect } from '@playwright/test';
import { LoginAction } from '../PageActions/LoginPageAction.spec.js';
import { CheckBoxAdminAction } from '../PageActions/CheckBoxAdminAction.spec.js';

test.describe('Delete ESS User Using Checkbox', () => {

    test('Create ESS user, select via checkbox, delete', async ({ page }) => {
        const loginActionRef = new LoginAction(page, expect);
        const adminActionRef = new CheckBoxAdminAction(page, expect);
        const username = 'ess' + String(Date.now()).slice(-6);

        await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
        await loginActionRef.enterusername('Admin');
        await loginActionRef.enterpassword('admin123');
        await loginActionRef.clickonloginbutton();
        await expect(page).toHaveURL(/dashboard/);

        await adminActionRef.clickonadminbutton();
        await adminActionRef.addessuser(username, 'Test@1234');

        await adminActionRef.searchuser(username);
        await adminActionRef.selectfirstcheckbox();
        await adminActionRef.clickdeleteselected();
        await adminActionRef.confirmdelete();

        await adminActionRef.verifyuserdeleted(username);
    });
});