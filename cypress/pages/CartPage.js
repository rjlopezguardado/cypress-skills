import {BaseActions} from "../support/BaseActions";

export class CartPage {
    elements = {
        baseActions: new BaseActions(),
        addToCartBtn: () => cy.get('[data-qa="btn btn-default add-to-cart"]'),
        productTitle: () => cy.get(".productinfo"),
        continueShoppingModal: () => cy.get('.modal-content'),
        viewCartLabel:() => cy.get('li').contains('View Cart'),
        quantityInput:() => cy.get('[name="quantity"]'),
        uniqueProduct:() => cy.get('#product-1'),
        proceedToCheckoutBtn:() => cy.get('a'),
        messageOrderPlaced:() => cy.get('.col-sm-9'),
        //productList:() => cy.get(`#product-${productNumber}`)
    }

    addToCart(productName){
        this.elements.productTitle().contains(productName).parents(".single-products")
            .contains("Add to cart").click();
    }

    clickContinueBtn() {
        this.elements.continueShoppingModal()
            .children(".modal-footer")
            .contains("Continue Shopping").click();
    }
    verifyCartItems(...prices) {
        prices.forEach((price, index) => {
            const productNumber = index + 1;
            cy.get(`#product-${productNumber}`)
                .should('be.visible')
                .and('contain.text', price);
        });
    }
    incrementProductQuantity(){
        this.elements.quantityInput().clear().type("4");
    }
    clickViewCart(){
        this.elements.continueShoppingModal().children(".modal-body").contains("View Cart").click();
    }
    validateQuantity(quantity){
        this.elements.uniqueProduct().find('.disabled').should('contain.text', quantity);
    }
    clickProceedToCheckout(){
        this.elements.proceedToCheckoutBtn().contains("Proceed To Checkout").click();
    }
    clickLoginToCheckout(){
        this.elements.continueShoppingModal().children(".modal-body").contains("u","Register / Login").click();
    }
    assertOrderPlacedMessage(message){
        this.elements.messageOrderPlaced().contains(message).should('be.visible');
    }
}