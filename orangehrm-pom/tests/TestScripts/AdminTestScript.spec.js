import { test, expect } from '@playwright/test';

import { LoginAction } from '../PageActions/LoginPageAction.spec.js';
import { AdminPageAction } from '../PageActions/AdminPageAction.spec.js';

test.describe('Admin Page Test', () => {

    test('Admin Username Search Test', async ({ page }) => {

        const loginActionRef = new LoginAction(page, expect);
        const adminActionRef = new AdminPageAction(page, expect);

        try {

            console.info("Test execution started");

            await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

            
            await loginActionRef.enterusername('Admin');
            await loginActionRef.enterpassword('admin123');
            await loginActionRef.clickonloginbutton();

            
            await expect(page).toHaveURL(/dashboard/);

            console.info("Login successful");

            
            await adminActionRef.clickonadminbutton();

            console.info("Admin page opened successfully");

            try {

                console.info("Admin search started");

                await adminActionRef.enteradminusername('Admin');

                await adminActionRef.clickonsearchbutton();

                console.info("Admin  search button work  successfully");

            }
            catch (error) {

                console.error("Admin search failed", error.message);
                throw error;

            }

        }
        catch (error) {

            console.error("Some Error occured during Admin page test", error.message);
            throw error;

        }
        finally {

            console.info("Admin page  sucessfully");

        }

    });

});
