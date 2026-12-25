import accountCreation from "../../test-data/accountCreation.json";
import {expect, test} from "../../src/fixtures/TestFixture";

test("Verify Account creation with valid credential", async({homePage, loginPage, selfRegisterPage})=>{
    await homePage.acceptCookies();
    await homePage.clickOnUserLogo();
    await loginPage.clickOnRegisterAccountLink();
    await selfRegisterPage.createAccount(
    accountCreation.validAccountCreation.firstName,
    accountCreation.validAccountCreation.lastname,
    accountCreation.validAccountCreation.emailAddress,
    accountCreation.validAccountCreation.password
);
});