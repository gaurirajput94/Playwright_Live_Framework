import accountCreation from "../../test-data/accountCreation.json";
import {expect, test} from "../../src/fixtures/TestFixture";

test("Verify Add to card functionality", async({homePage, loginPage, selfRegisterPage, shopPage})=>{
    await homePage.acceptCookies();
    await shopPage.openShop();
})
