import {PageManager} from "../pages/PageManager/PageManager";

describe('Products page regression', () => {
    const pm = new PageManager()
    beforeEach(function () {
        cy.visit('/');
        pm.headerPageObject().validateHomePage();
        pm.headerPageObject().clickOn('Products')
    })
    it("Verify all product page and detail page", () => {
        pm.productPageObject().assertTitle()
        pm.productPageObject().clickProduct("Blue Top")
    })
})