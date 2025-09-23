import {PageManager} from "../pages/PageManager/PageManager";

describe('Header test cases', () => {
    const pm = new PageManager()
    beforeEach(function () {
        cy.visit('/');
        pm.headerPageObject.validateHomePage();
    })
    it('validate contact us form', () => {
        pm.headerPageObject.clickOn('Contact us')
        pm.contactUsPageObject.validateContactUsIsVisible()
        pm.contactUsPageObject.fillGetInTouchForm(pm.data.userData.userDeleted.name, pm.data.userData.userDeleted.deletedEmail,
            pm.data.userData.contactUsForm.subject, pm.data.userData.contactUsForm.message
        )
        pm.contactUsPageObject.uploadFile()
        pm.contactUsPageObject.clickOnSubmit()
        cy.on('window:confirm', ()=>{
            return true
        })
        pm.contactUsPageObject.assertSuccessMessageIsVisible()
        pm.contactUsPageObject.clickOnHomeBtn()
        pm.headerPageObject.validateHomePage();
    })

    it('validate test cases page', () => {
        pm.headerPageObject.clickOn('Test Cases')
        pm.testCasePageObject.validateTestCasesPage()
    })
})