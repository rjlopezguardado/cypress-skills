import {BaseActions} from "../support/BaseActions";

export class CartPage {
    elements = {
        baseActions: new BaseActions(),
        addToCartBtn: () => cy.get('[data-qa="btn btn-default add-to-cart"]'),
        productTitle: () => cy.get(".productinfo"),
        continueShoppingModal: () => cy.get('.modal-content'),
        //productList:() => cy.get(`#product-${productNumber}`)
    }

    clickProduct(productName){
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
}