import {PageManager} from "../pages/PageManager/PageManager";

describe("Cart regression tests",()=>{
    const pm = new PageManager()
    beforeEach(function () {
        cy.visit("/")
        pm.headerPageObject.validateHomePage();
    })
    it("TC11 - Verify Subscription in Cart page",()=>{
        pm.headerPageObject.clickOn('Cart')
        pm.homePageObject.scrollToFooter()
        pm.homePageObject.assertSubscriptionTitle()
        pm.homePageObject.fillEmail(pm.data.userData.loginUser.email)
        pm.homePageObject.sendForm()
        pm.homePageObject.assertSuccessMessage()
    })
    it("TC12 - Add Products in Cart",()=>{
        pm.headerPageObject.clickOn(' Signup / Login')
        pm.loginPageObject.assertLoginFormIsDisplayed();
        pm.loginPageObject.validLogin(pm.data.userData.loginUser.email, pm.data.userData.loginUser.password);
        pm.headerPageObject.clickOn('Products')
        pm.cartPageObject.clickProduct(pm.data.productData.products_1.name)
        pm.cartPageObject.clickContinueBtn()
        pm.cartPageObject.clickProduct(pm.data.productData.products_2.name)
        pm.cartPageObject.clickContinueBtn()
        pm.headerPageObject.clickOn('Cart')
        pm.cartPageObject.verifyCartItems(pm.data.productData.products_1.price, pm.data.productData.products_2.price)
    })
})