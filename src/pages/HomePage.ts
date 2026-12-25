import {Locator, Page, expect} from '@playwright/test';
import { config } from '../../tempconfig/env.config';
import {CommonUtil} from "../utils/CommonActionUtil";
import {BasePage} from "../pages/BasePage";

export class HomePage extends BasePage{
    readonly acceptCookie: Locator;
    readonly userlogo: Locator;
   
    public constructor(page: Page){
    super(page);
    this.acceptCookie = page.locator('#onetrust-accept-btn-handler').first();
    this.userlogo= page.locator('.icon-menu').nth(1);
}

    async acceptCookies(): Promise<void> {
    await this.commonUtil.clickElement(this.acceptCookie);
    await expect(this.acceptCookie).toBeHidden();
}

    public async clickOnUserLogo(): Promise<void> {
        await this.commonUtil.clickElement(this.userlogo);
    }
}
