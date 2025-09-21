export class SignupPage {
    elements = {
        email: () => cy.get('[data-qa="signup-email"]'),
        name: () => cy.get('[data-qa="signup-name"]'),
        titleSignUp: () => cy.get('.signup-form > h2'),
        titleAccInfo: () => cy.get(".title").contains("Account Information"),
        signupBtn: () => cy.get('[data-qa="signup-button"]'),
        genderRadio: () => cy.get("#id_gender1"),
        password: () => cy.get('[data-qa="password"]'),
        dayOB: () => cy.get('[data-qa="days"]'),
        monthOB: () => cy.get('[data-qa="months"]'),
        yearOB: () => cy.get('[data-qa="years"]'),
        newsCheckbox: () => cy.get('#newsletter'),
        optionalCheckbox: () => cy.get('#optin'),

        firstName:() => cy.get('[data-qa="first_name"]'),
        lastName:() => cy.get('[data-qa="last_name"]'),
        company:() => cy.get('[data-qa="company"]'),
        address:() => cy.get('[data-qa="address"]'),
        country:() => cy.get('[data-qa="country"]'),
        state:() => cy.get('[data-qa="state"]'),
        city:() => cy.get('[data-qa="city"]'),
        zipCode:() => cy.get('[data-qa="zipcode"]'),
        mobile:() => cy.get('[data-qa="mobile_number"]'),

        createBtn:() => cy.get('[data-qa="create-account"]'),
        titleAccountSuccess:() => cy.get('.title').contains("Account Created"),
        accountCreateBtn:() => cy.get('[data-qa="continue-button"]'),
        titleAccountDeleted:() => cy.get('.title').contains("Account Deleted"),
        accountDeletedBtn:() => cy.get('[data-qa="continue-button"]'),

        signUpError:() =>cy.get('.signup-form p')
    }

    assertSignUpFormIsDisplayed(){
        this.elements.titleSignUp().should('be.visible');
    }
    validateSignUpError(){
        this.elements.signUpError().contains("Email Address already exist!").should('be.visible');
    }
    setName(name){
        this.elements.name().type(name);
    }
    setEmail(email){
        this.elements.email().type(email);
    }
    clickOnSignUp(){
        this.elements.signupBtn().click();
    }
    assertAccInfoFormIsDisplayed(){
        this.elements.titleAccInfo().should('be.visible');
    }
    fillingUpAccountInformation(password, day, month, year){
        this.elements.genderRadio().click();
        this.elements.password().type('!Core360');
        this.elements.dayOB().select(day);
        this.elements.monthOB().select(month);
        this.elements.yearOB().select(year);
        this.elements.newsCheckbox().click();
        this.elements.optionalCheckbox().click();
    }

    fillAddressDetails(firstName,lastName,company,address,country,city, state, zip, mobileNumber){
        this.elements.firstName().type(firstName);
        this.elements.lastName().type(lastName);
        this.elements.company().type(company);
        this.elements.address().type(address);
        this.elements.country().select(country);
        this.elements.city().type(city);
        this.elements.state().type(state);
        this.elements.zipCode().type(zip);
        this.elements.mobile().type(mobileNumber);
    }

    clickCreateAccount(){
        this.elements.createBtn().click();
    }

    assertAccountCreated(){
        this.elements.titleAccountSuccess().should('be.visible');
        this.elements.accountCreateBtn().click();
    }

    assertAccountDeleted(){
        this.elements.titleAccountDeleted().should('be.visible');
        this.elements.accountDeletedBtn().click();
    }
}