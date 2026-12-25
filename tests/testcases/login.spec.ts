import loginData from "../../test-data/userlogin.json";
import {expect, test} from "../../src/fixtures/TestFixture";

test(`Verify Login with valid credential - ${loginData.validUser}`, async({homePage, loginPage})=>{
    await homePage.acceptCookies();
    await homePage.clickOnUserLogo();
    await loginPage.login(loginData.validUser.email, loginData.validUser.password);
});

test(`Verify Login with invalid credential - ${loginData.invalidUser}`, async({homePage, loginPage})=>{
    await homePage.acceptCookies();
    await homePage.clickOnUserLogo();
    await loginPage.login(loginData.invalidUser.email, loginData.invalidUser.password);
    await loginPage.loginErrorMessage();
});