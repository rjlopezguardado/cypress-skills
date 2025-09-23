import {PageManager} from "../pages/PageManager/PageManager";

describe('Sign Up', () => {
    const pm = new PageManager()
    beforeEach(function () {
        cy.visit('/');
        pm.headerPageObject.clickOn(' Signup / Login')
    })
    it('should sign up', () => {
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
        pm.headerPageObject.assertLoggedUserIs(pm.data.userData.userDeleted.name+" "+ pm.data.userData.userDeleted.lastName)
        pm.headerPageObject.clickOnDeleteAccount('Logout')
        pm.signupPageObject.assertAccountDeleted()
    })

    it('should show validation error when sign up with incorrect email', () => {
        pm.signupPageObject.setEmail(pm.data.userData.loginUser.email)
        pm.signupPageObject.setName(pm.data.userData.userDeleted.name+" "+ pm.data.userData.userDeleted.lastName)
        pm.signupPageObject.clickOnSignUp()
        pm.signupPageObject.validateSignUpError()

    })

})