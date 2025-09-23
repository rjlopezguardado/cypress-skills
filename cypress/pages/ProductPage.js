import { BaseActions } from '../support/BaseActions';

export class ProductPage {
    elements = {
        baseActions: new BaseActions(),
        productTitle: () => cy.get(".productinfo"),
        productList:() => cy.get(".features_items"),
        productInfo:() => cy.get(".product-information"),
        searchBar:() => cy.get('[name="search"]'),
        searchBtn:() => cy.get('#submit_search')
    }

    assertTitle(title) {
        this.elements.baseActions.assertTitle(title);
    }
    clickProduct(productName){
        this.elements.productTitle().contains(productName).parents(".single-products").siblings(".choose").contains("View Product").click();
    }
    assertProductList(){
        this.elements.productList().should('be.visible');
    }
    assertProductInfo(productName){
        this.elements.productInfo().contains(productName).should('be.visible');
    }
    searchProduct(productName, title){
        this.elements.searchBar().type(productName);
        this.elements.searchBtn().click();
        //Validate that the product is displayed
        this.elements.productList().contains(productName).should('be.visible');
    }
    clickAddtoCart(){
        this.elements.productInfo().contains("button","Add to cart").click();
    }
}