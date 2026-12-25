import {HomePage} from "../pages/HomePage";
import {LoginPage} from "../pages/LoginPage";
import {SelfRegisterPage} from "../pages/SelfRegisterPage";
import {ShopPage} from "../pages/ShopPage";
import {test as base, expect} from "./BaseFixture";

type TestFixture = {
    homePage: HomePage;
    loginPage : LoginPage;
    selfRegisterPage : SelfRegisterPage;
    shopPage : ShopPage;
}

export const test = base.extend<TestFixture>({
    homePage : async ({page}, use) =>{
        await use(new HomePage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },

    selfRegisterPage: async ({ page }, use) => {
        await use(new SelfRegisterPage(page));
    },

    shopPage: async ({ page }, use) => {
        await use(new ShopPage(page));
    }
});
export {expect};