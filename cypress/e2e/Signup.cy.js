import {PageManager} from "../pages/PageManager/PageManager";

describe('Sign Up', () => {
    const pm = new PageManager()
    beforeEach(function () {
        cy.visit('/');
        pm.headerPageObject().clickOn(' Signup / Login')
    })
    it('should sign up', () => {
        pm.signupPageObject().assertSignUpFormIsDisplayed()
        pm.signupPageObject().setEmail(pm.testData().userDeleted.deletedEmail)
        pm.signupPageObject().setName(pm.testData().userDeleted.name+" "+ pm.testData().userDeleted.lastName)
        pm.signupPageObject().clickOnSignUp()
        pm.signupPageObject().assertAccInfoFormIsDisplayed()
        pm.signupPageObject().fillingUpAccountInformation(
            pm.testData().userDeleted.password,
            pm.testData().userDeleted.day,
            pm.testData().userDeleted.month,
            pm.testData().userDeleted.year
        )
        pm.signupPageObject().fillAddressDetails(
            pm.testData().userDeleted.name, pm.testData().userDeleted.lastName, pm.testData().userDeleted.company,
            pm.testData().userDeleted.address, pm.testData().userDeleted.country, pm.testData().userDeleted.city,
            pm.testData().userDeleted.state, pm.testData().userDeleted.zip,
            pm.testData().userDeleted.phone
        )
        pm.signupPageObject().clickCreateAccount()
        pm.signupPageObject().assertAccountCreated()
        pm.headerPageObject().assertLoggedUserIs(pm.testData().userDeleted.name+" "+ pm.testData().userDeleted.lastName)
        pm.headerPageObject().clickOnDeleteAccount('Logout')
        pm.signupPageObject().assertAccountDeleted()
    })

    it('should show validation error when sign up with incorrect email', () => {
        pm.signupPageObject().setEmail(pm.testData().loginUser.email)
        pm.signupPageObject().setName(pm.testData().userDeleted.name+" "+ pm.testData().userDeleted.lastName)
        pm.signupPageObject().clickOnSignUp()
        pm.signupPageObject().validateSignUpError()

    })

})