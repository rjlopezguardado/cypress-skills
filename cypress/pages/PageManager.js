import {HeaderPage} from './HeaderPage'
import {SignupPage} from "./SignupPage";
const TestingData = require('../fixtures/testdata.json');

export class PageManager {

    headerPageObject(){
        return new HeaderPage();
    }
    signupPageObject(){
        return new SignupPage();
    }
    testData(){
    return TestingData;}
}