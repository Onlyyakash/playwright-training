// Inheritance and Method Overriding (POM-style BasePage -> LoginPage)

class BasePage {
  constructor(url) {
    this.url = url;
  }

  open() {
    console.log(`Opening URL: ${this.url}`);
  }
}

class LoginPage extends BasePage {
  constructor(url, username) {
    super(url);
    this.username = username;
  }

  open() {
    super.open();
    console.log(`Ready to log in as ${this.username}`);
  }
}

const loginPage = new LoginPage('https://www.saucedemo.com', 'standard_user');
loginPage.open();
