import {PageManager} from "../pages/PageManager/PageManager";

describe('Login', () => {
    const pm = new PageManager()
    beforeEach(function () {
        cy.visit('/');
        pm.headerPageObject().validateHomePage();
        pm.headerPageObject().clickOn(' Signup / Login')
    })

    it('should login', ()=>{
        pm.loginPageObject().assertLoginFormIsDisplayed();
        pm.loginPageObject().validLogin(pm.testData().loginUser.email, pm.testData().loginUser.password);
    })
    it('should show validation error when login with incorrect password', ()=>{
        pm.loginPageObject().assertLoginFormIsDisplayed();
        pm.loginPageObject().invalidLogin(pm.testData().loginUser.email, pm.testData().loginUser.wrongPassword);
        pm.loginPageObject().assertValidationErrorIsDisplayed();
    })

    it("Logout User", () => {
        pm.loginPageObject().assertLoginFormIsDisplayed();
        pm.loginPageObject().validLogin(pm.testData().loginUser.email, pm.testData().loginUser.password);
    })
})