export class HeaderPage {

    elements = {
        header: () => cy.get('.nav'),
        homeLogo: () => cy.get("[class='logo pull-left']"),
        loginBtn: () => cy.get("[class='fa fa-lock']"),
        loggedUserLbl: () => cy.get('b'),
        logoutBtn: () => cy.get("i[class='fa fa-lock']"),
        deleteAccountBtn: () => cy.get("i[class='fa fa-trash-o']"),
        contactUsBtn: () => cy.get("i[class='fa fa-envelope']"),
        homeBtn:()=> cy.contains("button", "APIs list for practice")
    }

    clickOn(section) {
        this.elements.header().contains(section).click();
    }
    assertLogoIsVisible() {
        this.elements.homeLogo().should('be.visible');
    }

    assertLoggedUserIs(name) {
        this.elements.loggedUserLbl().should('have.text', name, { timeout: 8000 });
    }

    clickOnDeleteAccount() {
        this.elements.deleteAccountBtn().click();
    }

    validateHomePage(){
        this.elements.homeBtn().should('be.visible');
    }
}