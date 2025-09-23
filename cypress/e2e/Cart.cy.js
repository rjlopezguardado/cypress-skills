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
        pm.headerPageObject.clickOn('Products')
        pm.cartPageObject.addToCart(pm.data.productData.products_1.name)
        pm.cartPageObject.clickContinueBtn()
        pm.cartPageObject.addToCart(pm.data.productData.products_2.name)
        pm.cartPageObject.clickContinueBtn()
        pm.headerPageObject.clickOn('Cart')
        pm.cartPageObject.verifyCartItems(pm.data.productData.products_1.price, pm.data.productData.products_2.price)
    })
    it("TC13 - Verify Address Details in Cart",()=>{
        pm.headerPageObject.clickOn('Products')
        pm.productPageObject.clickProduct(pm.data.productData.products_1.name)
        pm.productPageObject.assertProductInfo(pm.data.productData.products_1.name)
        pm.cartPageObject.incrementProductQuantity()
        pm.productPageObject.clickAddtoCart()
        pm.cartPageObject.clickViewCart()
        pm.cartPageObject.validateQuantity("4");
    })
    it("TC14 - Place Order: Register while Checkout",()=>{
        pm.headerPageObject.validateHomePage();
        pm.cartPageObject.addToCart(pm.data.productData.products_1.name)
        pm.cartPageObject.clickViewCart()
        pm.cartPageObject.clickProceedToCheckout()
        pm.cartPageObject.clickLoginToCheckout()
        pm.signupPageObject.assertSignUpFormIsDisplayed()
        pm.signupPageObject.setEmail(pm.data.userData.userDeleted.deletedEmail)
        pm.signupPageObject.setName(pm.data.userData.userDeleted.name+" "+ pm.data.userData.userDeleted.lastName)
        pm.signupPageObject.clickOnSignUp()
        pm.signupPageObject.assertAccInfoFormIsDisplayed()
        pm.signupPageObject.fillingUpAccountInformation(
            pm.data.userData.userDeleted.password,
            pm.data.userData.userDeleted.day,
            pm.data.userData.userDeleted.month,
            pm.data.userData.userDeleted.year
        )
        pm.signupPageObject.fillAddressDetails(
            pm.data.userData.userDeleted.name, pm.data.userData.userDeleted.lastName, pm.data.userData.userDeleted.company,
            pm.data.userData.userDeleted.address, pm.data.userData.userDeleted.country, pm.data.userData.userDeleted.city,
            pm.data.userData.userDeleted.state, pm.data.userData.userDeleted.zip,
            pm.data.userData.userDeleted.phone
        )
        pm.signupPageObject.clickCreateAccount()
        pm.signupPageObject.assertAccountCreated()
        pm.headerPageObject.clickOn('Cart')
        pm.cartPageObject.clickProceedToCheckout()
        pm.checkoutPageObject.assertAddressDetails(pm.data.userData.userDeleted.company, pm.data.userData.userDeleted.address)
        pm.checkoutPageObject.fillCommentArea("Place Order")
        pm.checkoutPageObject.clickPlaceOrder()
        pm.checkoutPageObject.fillPaymentDetails(
            pm.data.userData.paymentDetails.nameOnCard,
            pm.data.userData.paymentDetails.cardNumber,
            pm.data.userData.paymentDetails.cvc,
            pm.data.userData.paymentDetails.expirationMonth,
            pm.data.userData.paymentDetails.expirationYear
        )
        pm.checkoutPageObject.clickPayAndConfirmOrder()
        pm.cartPageObject.assertOrderPlacedMessage("Congratulations! Your order has been confirmed!")
     
        pm.headerPageObject.clickOnDeleteAccount('Logout')
        pm.signupPageObject.assertAccountDeleted()
    })
    it("TC15 - Place Order: Register before Checkout",()=>{
        pm.headerPageObject.clickOn(' Signup / Login')
        pm.signupPageObject.assertSignUpFormIsDisplayed()
        pm.signupPageObject.setEmail(pm.data.userData.userDeleted.deletedEmail)
        pm.signupPageObject.setName(pm.data.userData.userDeleted.name+" "+ pm.data.userData.userDeleted.lastName)
        pm.signupPageObject.clickOnSignUp()
        pm.signupPageObject.assertAccInfoFormIsDisplayed()
        pm.signupPageObject.fillingUpAccountInformation(
            pm.data.userData.userDeleted.password,
            pm.data.userData.userDeleted.day,
            pm.data.userData.userDeleted.month,
            pm.data.userData.userDeleted.year
        )
        pm.signupPageObject.fillAddressDetails(
            pm.data.userData.userDeleted.name, pm.data.userData.userDeleted.lastName, pm.data.userData.userDeleted.company,
            pm.data.userData.userDeleted.address, pm.data.userData.userDeleted.country, pm.data.userData.userDeleted.city,
            pm.data.userData.userDeleted.state, pm.data.userData.userDeleted.zip,
            pm.data.userData.userDeleted.phone
        )
        pm.signupPageObject.clickCreateAccount()
        pm.signupPageObject.assertAccountCreated()
        pm.headerPageObject.clickOn('Products')
        pm.cartPageObject.addToCart(pm.data.productData.products_1.name)
        pm.cartPageObject.clickViewCart()
        pm.cartPageObject.clickProceedToCheckout()
        pm.checkoutPageObject.assertAddressDetails(pm.data.userData.loginUser.company, pm.data.userData.loginUser.address)
        pm.checkoutPageObject.fillCommentArea("Place Order")
        pm.checkoutPageObject.clickPlaceOrder()
        pm.checkoutPageObject.fillPaymentDetails(
            pm.data.userData.paymentDetails.nameOnCard,
            pm.data.userData.paymentDetails.cardNumber,
            pm.data.userData.paymentDetails.cvc,
            pm.data.userData.paymentDetails.expirationMonth,
            pm.data.userData.paymentDetails.expirationYear
        )
        pm.checkoutPageObject.clickPayAndConfirmOrder()
        pm.cartPageObject.assertOrderPlacedMessage("Congratulations! Your order has been confirmed!")
        pm.headerPageObject.clickOnDeleteAccount('Logout')
        pm.signupPageObject.assertAccountDeleted()
    })  
})