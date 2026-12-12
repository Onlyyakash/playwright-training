import { LoginPage } from '../PageObject/LoginPageObject.spec';

export class LoginAction extends LoginPage{

    constructor(page,expect){
        super(page,expect);

    }

    async enterusername(username){
        //await this.username.scrollIntoViewIfNeeded();
        await this.username.fill(username);

    }

    async enterpassword(password){
       // await this.password.scrollIntoViewIfNeeded();
        await this.password.fill(password);
    }

    async clickonloginbutton(){
        await this.login_button.click();
    }

    

    

}