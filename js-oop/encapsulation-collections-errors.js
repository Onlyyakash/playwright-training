// Encapsulation, Abstraction, Collections (Map/Set), and Exception Handling

class BrowserSession {
  #isOpen = false;

  start() {
    this.#isOpen = true;
    console.log('Browser session started');
  }

  navigate(url) {
    if (!this.#isOpen) {
      throw new Error('Cannot navigate before starting browser session');
    }
    console.log(`Navigated to ${url}`);
  }

  close() {
    this.#isOpen = false;
    console.log('Browser session closed');
  }
}

const session = new BrowserSession();
try {
  session.start();
  session.navigate('https://opensource-demo.orangehrmlive.com');
} catch (err) {
  console.error('Error:', err.message);
} finally {
  session.close();
}

// Collections: Set & Map
const uniqueBrowsers = new Set(['chromium', 'firefox', 'webkit', 'chromium']);
const credentials = new Map([
  ['orangehrm', 'Admin / admin123'],
  ['saucedemo', 'standard_user / secret_sauce'],
]);

console.log('Unique browsers:', [...uniqueBrowsers]);
console.log('SauceDemo creds:', credentials.get('saucedemo'));
