import {PageManager} from "../pages/PageManager";

describe('Login', () => {
    const pm = new PageManager()
    beforeEach(function () {
        cy.visit('/');
        pm.headerPageObject().clickOn(' Signup / Login')
    })
    it('should login', ()=>{

    })
})