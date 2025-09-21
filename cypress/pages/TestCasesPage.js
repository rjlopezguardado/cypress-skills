import { BaseActions } from './BaseActions/BaseActions';

export class TestCasesPage  {
    elements = {
        baseActions: new BaseActions(),
    }

    validateTestCasesPage(){
        this.elements.baseActions.assertTitle("Test Cases");
    }
}