export class BaseActions {
    elements = {
        title:()=> cy.get(".title"),
    };

    uploadFiles(locator, path){
        cy.get(locator).selectFile(path);
    }

    assertTitle(title){
        return this.elements.title().contains(title).should('be.visible');
    }

    assertElement(tagName, text){
        cy.get(tagName).contains(text).should('be.visible');
    }
}