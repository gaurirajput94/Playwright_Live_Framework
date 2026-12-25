import {Locator, Page, expect} from '@playwright/test';
import { config } from '../../tempconfig/env.config';
export class RandomUtil {
    readonly page: Page;
    readonly commonUtil: RandomUtil;

    constructor(page: Page) {
        this.page = page;
        this.commonUtil = new RandomUtil(page);
    }

    generateRandomNumber(min: number, max: number): number{
        return Math.floor(
        Math.random() * (max-min + 1)) + min;
    }

    generateRandomString(no : number) : string{
        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        let result = "";
        for (let i=0; i <no; i++){
            result += characters.charAt(
                Math.floor(Math.random() * characters.length)
            );
        }
    return result;
    }

    generateRandomEmail(): string{
        return `test${Date.now()}@example.com`;
    }
}