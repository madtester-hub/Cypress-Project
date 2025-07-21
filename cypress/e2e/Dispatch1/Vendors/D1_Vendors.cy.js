//  Cypress & Environment
import { elements } from "../../../support/Elements/elements.js";
const el = elements();
const env = Cypress.env(); 

// Feature Support Functions
import { login } from "../../../support/Login/D1_LoginGroups";
import { d1AddVendor } from "../../../support/Dispatch1/Vendors/D1_AddVendorGroups";
import { d1EditVendor } from "../../../support/Dispatch1/Vendors/D1_EditVendorGroups";
import { d1DeleteVendor } from "../../../support/Dispatch1/Vendors/D1_DeleteVendorGroups";

//  Test block
describe('Add, Edit, Delete Vendors', () => {
  it('should add, edit, and delete a vendor', () => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(env.email, env.password);
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(el.taskDashboardHeader, { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

    //clean up any existing vendors before starting the test
    d1DeleteVendor(); 
    cy.log('✅ Cleaned up existing vendors');

    // Step 3: Add Vendor
    d1AddVendor();
    cy.log('✅ Vendor added');

    // Step 4: Edit Vendor
    d1EditVendor();
    cy.log('✅ Vendor edited');

    // // Step 5: Delete Vendor 
    // d1_deletevendor(); // Make sure this function includes all necessary validations
    // cy.log('✅ Vendor deleted');
  });
});
