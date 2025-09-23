import {HeaderPage} from '../HeaderPage'
import {SignupPage} from "../SignupPage";
import {LoginPage} from "../LoginPage";
import {ContactUsPage} from "../ContactUsPage";
import {TestCasesPage} from "../TestCasesPage";
import {ProductPage} from "../ProductPage";
import {HomePage} from "../HomePage";
import {CartPage} from "../CartPage";
import {CheckoutPage} from '../CheckoutPage';
const UserData = require('../../fixtures/userData.json');
const ProductData = require('../../fixtures/productsData.json');

export class PageManager {
    constructor(){
        this.headerPageObject = new HeaderPage();
        this.signupPageObject = new SignupPage();
        this.loginPageObject = new LoginPage();
        this.contactUsPageObject = new ContactUsPage();
        this.testCasePageObject = new TestCasesPage();
        this.productPageObject = new ProductPage();
        this.homePageObject = new HomePage();
        this.cartPageObject = new CartPage();
        this.checkoutPageObject = new CheckoutPage();
        this.data ={
            userData: UserData,
            productData: ProductData
        }
    }
}