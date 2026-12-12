// Classes, Constructors, and Static Members in JavaScript

class TestUser {
  static defaultRole = 'ESS';

  constructor(username, role = TestUser.defaultRole) {
    this.username = username;
    this.role = role;
  }

  describe() {
    return `User: ${this.username} | Role: ${this.role}`;
  }

  static createAdmin(username) {
    return new TestUser(username, 'Admin');
  }
}

const essUser = new TestUser('akash_qa');
const adminUser = TestUser.createAdmin('Admin');

console.log(essUser.describe());
console.log(adminUser.describe());
