import {Locator, Page, expect} from '@playwright/test';
import { config } from '../../tempconfig/env.config';
export class CommonUtil {
    constructor(private page: Page) {}

    async clickElement(element: Locator){
        await expect (element).toBeVisible(); 
        await element.click();
    }

     async fillInput(element: Locator, value: string){
        await expect(element).toBeVisible(); 
        await element.fill(value);
    }

    async getText(element: Locator): Promise<string> {
        await expect(element).toBeVisible();
        return await element.innerText();
    }

    async isElementVisible(element : Locator) : Promise<boolean>{
        return await element.isVisible();
    }
}