import { BaseActions } from '../support/BaseActions';

export class TestCasesPage  {
    elements = {
        baseActions: new BaseActions(),
    }

    validateTestCasesPage(){
        this.elements.baseActions.assertTitle("Test Cases");
    }
}