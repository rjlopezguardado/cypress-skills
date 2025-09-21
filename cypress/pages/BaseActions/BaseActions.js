export class BaseActions {
    elements = {
        title:()=> cy.get(".title"),
    };
    uploadFiles(locator, path){
        cy.get(locator).selectFile(path);
    }

    assertTitle(title){
        this.elements.title().contains(title).should('be.visible');
    }
}