export class LoginPage {
    elements = {
        email: () => cy.get('[data-qa="login-email"]'),
        password: () => cy.get('[data-qa="login-password"]'),
        loginBtn: () => cy.get('[data-qa="login-button"]'),
    }
    login(email, password){
        this.elements.email().type(email);
        this.elements.password().type(password);
        this.elements.loginBtn().click();
    }
}