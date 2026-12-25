import { Locator, Page } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { emitWarning } from 'node:process';

export class SelfRegisterPage extends BasePage {

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly emailAddress: Locator;
    readonly createPassword: Locator;
    readonly confirmPassword: Locator;
    readonly registerButton: Locator;

    public constructor(page: Page) {
        super(page);
        this.firstName = page.locator("input[data-id='firstName']");
        this.lastName = page.locator("input[data-id='lastName']");
        this.emailAddress = page.locator("input[data-id='email']");
        this.createPassword = page.locator("input[data-id='password']");
        this.confirmPassword = page.locator("input[data-id='confirmPassword']");
        this.registerButton = page.getByText("Register");
    }

    async createAccount(firstName: string, lastName: string, emailAddress: string, createPassword: string): Promise<void> {
    await this.waitUtil.waitForElement(this.firstName);
    await this.commonUtil.clickElement(this.firstName);
    await this.commonUtil.fillInput(this.firstName, firstName+this.randomUtil.generateRandomString(10));

    await this.commonUtil.clickElement(this.lastName);
    await this.commonUtil.fillInput(this.lastName, lastName);

    await this.commonUtil.clickElement(this.emailAddress);
    await this.commonUtil.fillInput(this.emailAddress, emailAddress);
    await this.emailAddress.pressSequentially(emailAddress+this.randomUtil.generateRandomString(10)+"@gmail.com");

    await this.commonUtil.clickElement(this.createPassword);
    await this.commonUtil.fillInput(this.createPassword, createPassword);

    // Enter the same password in the confirmation field
    await this.commonUtil.clickElement(this.confirmPassword);
    await this.commonUtil.fillInput(this.confirmPassword, createPassword);

    await this.commonUtil.clickElement(this.registerButton);
}
}
