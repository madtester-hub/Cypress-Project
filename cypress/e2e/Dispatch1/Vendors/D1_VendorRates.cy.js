//  Cypress & Environment
const env = Cypress.env(); 

//  Feature Support Functions
import { login } from "../../../support/Login/D1_LoginGroups";
import { d1_addvendorrates } from "../../../support/Dispatch1/Vendors/D1_AddVendorRatesGroups";
import { d1_editvendorrates } from "../../../support/Dispatch1/Vendors/D1_EditVendorRatesGroups";
import { d1_deletevendorrates } from "../../../support/Dispatch1/Vendors/D1_DeleteVendorRatesGroups";

//  Test block
describe('Add, Edit, Delete Vendor Rates', () => {

  it('should login and navigate to dashboard',() => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(Cypress.env('email'), Cypress.env('password'));
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(Cypress.env('taskDashboardHeader'), { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

    //clean up any existing vendor rates
    d1_deletevendorrates(); 
    cy.log('✅ Cleaned up existing Vendor Rates');
    
    // Step 2: Navigate to contract
    d1_addvendorrates(); 
    cy.log('✅ Vendor Rates added');

    // Step 3: Edit the vendor rate
    d1_editvendorrates(); 
    cy.log('✅ Vendor Rates edited successfully');

    // Step 4: Delete the vendor rate
    d1_deletevendorrates(); 
    cy.log('✅ Vendor Rates deleted successfully');

    cy.reload(); // Reload the page to ensure all changes are applied
  });

});
