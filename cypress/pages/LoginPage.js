export class LoginPage {
    elements = {
        email: () => cy.get('[data-qa="login-email"]'),
        password: () => cy.get('[data-qa="login-password"]'),
        loginBtn: () => cy.get('[data-qa="login-button"]'),
        titleLogin: () => cy.get('.login-form > h2'),
        validationError: () => cy.get('.login-form p'),
    }

    assertLoginFormIsDisplayed(){
        this.elements.titleLogin().should('be.visible');
    }

    assertValidationErrorIsDisplayed(){
        this.elements.validationError().contains("Your email or password is incorrect!").should('be.visible');
    }
    
    validLogin(email, password){
        this.elements.email().type(email);
        this.elements.password().type(password);
        this.elements.loginBtn().click();
    }

    invalidLogin(email, wrongPassword){
        this.elements.email().type(email);
        this.elements.password().type(wrongPassword);
        this.elements.loginBtn().click();
    }
}