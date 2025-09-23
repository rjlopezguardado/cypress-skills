import {PageManager} from "../pages/PageManager/PageManager";

describe("Home page regression tests",()=>{
    const pm = new PageManager()
    beforeEach(function () {
        cy.visit('/');
        pm.headerPageObject.validateHomePage();
    })
    it('TC10 - Verify Subscription in home page', () => {
        pm.homePageObject.scrollToFooter()
        pm.homePageObject.assertSubscriptionTitle()
        pm.homePageObject.fillEmail(pm.data.userData.loginUser.email)
        pm.homePageObject.sendForm()
        pm.homePageObject.assertSuccessMessage()
    });
    
})