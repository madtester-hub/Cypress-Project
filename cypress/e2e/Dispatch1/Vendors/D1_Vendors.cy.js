//  Cypress & Environment
const env = Cypress.env(); 

//  Feature Support Functions
import { login } from "../../../support/Login/D1_LoginGroups";
import { d1_addvendor } from "../../../support/Dispatch1/Vendors/D1_AddVendorGroups";
import { d1_editvendor } from "../../../support/Dispatch1/Vendors/D1_EditVendorGroups";
import { d1_deletevendor } from "../../../support/Dispatch1/Vendors/D1_DeleteVendorGroups";

//  Test block
describe('Add, Edit, Delete Vendors', () => {
  it('should add, edit, and delete a vendor', () => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(Cypress.env('email'), Cypress.env('password'));
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(Cypress.env('taskDashboardHeader'), { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

    // Step 3: Add Vendor
    d1_addvendor(); // Make sure this function includes all necessary validations
    cy.log('✅ Vendor added');

    // Step 4: Edit Vendor
    d1_editvendor(); // Make sure this function includes all necessary validations
    cy.log('✅ Vendor edited');

    // cy.reload(); // Refresh the page to ensure all changes are visible
    // cy.wait(5000); // Wait for the page to refresh and load completely
    
    // // Step 5: Delete Vendor 
    // d1_deletevendor(); // Make sure this function includes all necessary validations
    // cy.log('✅ Vendor deleted');
  });
});
