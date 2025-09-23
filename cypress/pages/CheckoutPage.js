import { BaseActions } from "../support/BaseActions";
export class CheckoutPage {
    elements = {
        BaseActions: new BaseActions(),
        addressBox: () => cy.get('#address_delivery'),
        placeOrderBtn: () => cy.get('a'),
        commentArea: () => cy.get('.form-control'),
        nameOnCart:() => cy.get('[data-qa="name-on-card"]'),
        numberOnCard:() => cy.get('[data-qa="card-number"]'),
        cvcOnCard:() => cy.get('[data-qa="cvc"]'),
        expiryMonthOnCard:() => cy.get('[data-qa="expiry-month"]'),
        expiryYearOnCard:() => cy.get('[data-qa="expiry-year"]'),
        clickPayAndConfirmOrderBtn:() => cy.get('[data-qa="pay-button"]')
    }
    assertAddressDetails(address){
        this.elements.addressBox().contains("li", address);
    }
    clickPlaceOrder(){
        this.elements.placeOrderBtn().contains("Place Order").click();
    }
    fillCommentArea(comment){
        this.elements.commentArea().type(comment);
    }
    fillPaymentDetails(name, number, cvc, month, year){
        this.elements.nameOnCart().type(name);
        this.elements.numberOnCard().type(number);
        this.elements.cvcOnCard().type(cvc);
        this.elements.expiryMonthOnCard().type(month);
        this.elements.expiryYearOnCard().type(year);
    }
    clickPayAndConfirmOrder(){
        this.elements.clickPayAndConfirmOrderBtn().click();
    }
}