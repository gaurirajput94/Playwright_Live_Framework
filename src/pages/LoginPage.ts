import {Locator, Page, expect} from '@playwright/test';
import { config } from '../../tempconfig/env.config';
import {CommonUtil} from "../utils/CommonActionUtil";
import {BasePage} from "../pages/BasePage";

export class LoginPage extends BasePage{
readonly emailTextBox : Locator;
readonly passwordTextBox : Locator;
readonly loginBtn : Locator;
readonly invalidLoginErrorMessage : Locator;
readonly registerLink : Locator;

    public constructor(page: Page) {
        super(page);
        this.emailTextBox = page.locator("//input[@data-id='inputUsername']");
        this.passwordTextBox = page.locator("//input[@data-id='inputPassword']");
        this.loginBtn = page.getByText('Login');
        this.invalidLoginErrorMessage = page.getByText('Incorrect email or password');
        this.registerLink = page.getByText(`Create an Account`);
    }

    public async login(userName: string, password: string){
        await this.commonUtil.fillInput(this.emailTextBox, userName);
        await this.commonUtil.fillInput(this.passwordTextBox, password);
        await this.commonUtil.clickElement(this.loginBtn);
    }

    public async loginErrorMessage(){
        await this.commonUtil.isElementVisible(this.invalidLoginErrorMessage);   
    }

    public async clickOnRegisterAccountLink(){
        await this.commonUtil.clickElement(this.registerLink);
    }
}
