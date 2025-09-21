import {HeaderPage} from '../HeaderPage'
import {SignupPage} from "../SignupPage";
import {LoginPage} from "../LoginPage";
import {ContactUsPage} from "../ContactUsPage";
import {TestCasesPage} from "../TestCasesPage";
import {ProductPage} from "../ProductPage";
const TestingData = require('../../fixtures/testdata.json');

export class PageManager {

    headerPageObject(){
        return new HeaderPage();
    }
    signupPageObject(){
        return new SignupPage();
    }
    loginPageObject(){
        return new LoginPage();
    }
    contactUsPageObject(){
        return new ContactUsPage();
    }
    testCasePageObject(){
        return new TestCasesPage();
    }
    productPageObject(){
        return new ProductPage();
    }
    testData(){
    return TestingData;}
}