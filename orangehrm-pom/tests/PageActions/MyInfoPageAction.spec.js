
import { MyInfoPage } from "../PageObject/MyInfoPageObject.spec.js";

export class MyInfoAction extends MyInfoPage {

  /**
   * @param {import('@playwright/test').Page} page
   * @param {import('@playwright/test').Expect} expect
   */
  constructor(page, expect) {
    super(page, expect);
  }

  async clickmyinfo() {
    await this.myinfotab.click();

    // Wait until My Info page is loaded
    await this.expect(this.firstname).toBeVisible();
  }

  async enterfirstname(firstname) {
    await this.expect(this.firstname).toBeVisible();

    await this.firstname.clear();
    await this.firstname.screenshot({
      path: 'C:\\Users\\purva\\OneDrive\\Desktop\\screenshots\\firstnamebeforeclear.png'
    });

    await this.firstname.fill(firstname);

    await this.firstname.screenshot({
      path: 'C:\\Users\\purva\\OneDrive\\Desktop\\screenshots\\firstnameafterfill.png'
    });
  }

  async entermiddlename(middlename) {
    await this.middlename.fill(middlename);
  }

  async enterlastname(lastname) {
    await this.lastname.fill(lastname);
  }

  async selectnationality() {
    await this.nationalitydropdownarrow.click();

    await this.expect(this.nationalitydropdownvalue).toBeVisible();

    await this.nationalitydropdownvalue.click();
  }

  async selectmarriedstatus() {
    await this.marriedstatusdropdownarrow.click();

    await this.expect(this.marriedstatusdropdownvalue).toBeVisible();

    await this.marriedstatusdropdownvalue.click();
  }

  async clicksavebutton() {
    await this.savebutton.click();
  }

  async verifyupdatesuccessmessage() {
    await this.expect(this.successmessage).toBeVisible();

    await this.expect(this.successmessage)
      .toContainText("Successfully Updated");
  }
}
