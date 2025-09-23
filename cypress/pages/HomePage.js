import {BaseActions} from '../support/BaseActions';

export class HomePage {
    elements = {
        baseActions: new BaseActions(),
        footer: () => cy.get("#footer"),
        email: () => cy.get('input[type="email"]'),
        submitBtn: () => cy.get('button[type="submit"]'),
        alertSuccess: () => cy.get('.alert-success')

    }

    scrollToFooter(){
        this.elements.footer().scrollIntoView();
    }
    assertSubscriptionTitle(){
        this.elements.footer().contains("Subscription");
    }
    fillEmail(email){
        this.elements.email().type(email);
    }
    sendForm(){
        this.elements.submitBtn().click();
    }
    assertSuccessMessage(){
        this.elements.alertSuccess().should('be.visible');
    }
}