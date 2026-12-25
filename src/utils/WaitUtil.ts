import {Locator, Page, expect} from '@playwright/test';

export class WaitUtil {
    readonly page: Page;
    readonly commonUtil: WaitUtil;

    constructor(page: Page) {
        this.page = page;
        this.commonUtil = new WaitUtil(page);
    }

    async waitForElement(element:Locator){
        await element.waitFor({
            state : 'visible'
        });
    }

    async waitForElementHidden(element: Locator){
        await element.waitFor({
            state : 'hidden'
        });
    }
}