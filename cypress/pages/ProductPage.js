import { BaseActions } from './BaseActions/BaseActions';

export class ProductPage {
    elements = {
        baseActions: new BaseActions(),
        productTitle: () => cy.get(".productinfo"),
    }

    assertTitle(){
        this.elements.baseActions.assertTitle("All Products");
    }
    clickProduct(productName){
        this.elements.productTitle().contains(productName).parents(".single-products").siblings(".choose").contains("View Product").click();
    }
}