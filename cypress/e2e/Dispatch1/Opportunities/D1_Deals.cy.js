//  Cypress & Environment
import 'cypress-wait-until';
const env = Cypress.env(); 

//  Feature Support Functions
import { login } from '../../../support/Login/D1_LoginGroups';
import { d1_adddeal } from '../../../support/Opportunities/D1_AddDealGroups';          
import { delete_deal } from '../../../support/Opportunities/D1_DeleteDealGroup';

//  Test block
describe('Add Delete Deal', () => {
    it('should add delete a Deal', () => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(Cypress.env('email'), Cypress.env('password'));
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(Cypress.env('taskDashboardHeader'), { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

    // Clean up any existing deals
    delete_deal();
    cy.log('✅ Cleaned up existing Deals');
               
    // Step 2: Add new Deal
    d1_adddeal();
    cy.log('✅ Deal added successfully');

    // Step 3: Delete the Deal
    delete_deal();
    cy.log('✅ Deal deleted successfully');

       // Step 4: Verify Deal deletion scripts here
       
    });
});