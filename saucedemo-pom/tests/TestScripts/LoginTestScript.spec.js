const { test,expect } = require('@playwright/test');
const { LoginAction } = require('../PageActions/LoginPageAction.spec.js');


test.describe('Login in SauceDemo Tests', () => {
  test('Valid login test', async ({ page }) => {

    const loginActionRef = new LoginAction(page,expect);
    

    await loginActionRef.launchbrowserandgotourl('https://www.saucedemo.com');
    await loginActionRef.enterUsername('problem_user');
    await loginActionRef.waitforsometime(3);
    await loginActionRef.enterPassword('secret_sauce');
    await loginActionRef.waitforsometime(3);
    await loginActionRef.clickOnLoginButton();
    await loginActionRef.closebrowser();
    
  });

  
});