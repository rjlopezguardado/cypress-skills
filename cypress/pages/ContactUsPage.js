import { BaseActions } from "./BaseActions/BaseActions";

export class ContactUsPage {
    elements = {
        baseActions: new BaseActions(),
        contactUsTitle: () => cy.get(".title"),
        nameTxtBox: () => cy.get("[data-qa='name']"),
        emailTxtBox: () => cy.get("[data-qa='email']"),
        subjectTxtBox: () => cy.get("[data-qa='subject']"),
        messageTxtBox: () => cy.get("[data-qa='message']"),
        submitBtn: () => cy.get("[data-qa='submit-button']"),
        successMessage: () => cy.get(".alert-success"),
        homeBtn: () => cy.get(".btn-success")

    }

    validateContactUsIsVisible(){
        this.elements.contactUsTitle().contains("Get In Touch").should('be.visible');
    }

    fillGetInTouchForm(name, email, subject, message){
        this.elements.nameTxtBox().type(name);
        this.elements.emailTxtBox().type(email);
        this.elements.subjectTxtBox().type(subject);
        this.elements.messageTxtBox().type(message);
    }
    clickOnSubmit(){
        this.elements.submitBtn().click();
    }
    assertSuccessMessageIsVisible(){
        this.elements.successMessage().should('be.visible');
    }

    clickOnHomeBtn(){
        this.elements.homeBtn().contains("Home").click();
    }
    uploadFile(){
        this.elements.baseActions.uploadFiles('input[type="file"', "cypress/fixtures/sample.txt");
    }
}