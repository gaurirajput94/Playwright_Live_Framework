import {Locator, Page, expect} from '@playwright/test';
import {CommonUtil} from "../utils/CommonActionUtil";
import {RandomUtil} from "../utils/RandomUtil";
import {WaitUtil} from "../utils/WaitUtil";

export class BasePage{
    readonly page : Page;
    readonly commonUtil : CommonUtil;
    readonly randomUtil : RandomUtil;
    readonly waitUtil : WaitUtil;

    public constructor (page : Page){
        this.page = page;
        this.commonUtil = new CommonUtil(page);
        this.randomUtil = new RandomUtil(page);
        this.waitUtil = new WaitUtil(page);
    }
}