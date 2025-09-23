import {PageManager} from "../pages/PageManager/PageManager";

describe('Products page regression', () => {
    const pm = new PageManager()
    beforeEach(function () {
        cy.visit('/');
        pm.headerPageObject.validateHomePage();
        pm.headerPageObject.clickOn('Products')
    })
    it("TC8 - Verify all product page and detail page", () => {
        pm.productPageObject.assertTitle("All Products")
        pm.productPageObject.assertProductList()
        pm.productPageObject.clickProduct(pm.data.productData.products_1.name)
        pm.productPageObject.assertProductInfo(pm.data.productData.products_1.name)
        pm.productPageObject.assertProductInfo(pm.data.productData.products_1.price)
    })

    it("TC9 - Search Product", () => {
        pm.productPageObject.searchProduct(pm.data.productData.products_1.name)
        pm.productPageObject.assertTitle("Searched Products")
        pm.productPageObject.assertProductList()
    })

})