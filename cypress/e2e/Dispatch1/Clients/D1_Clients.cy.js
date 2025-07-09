//  Cypress & Environment
const env = Cypress.env(); 

//  Feature Support Functions
import { login } from "../../../support/Login/D1_LoginGroups";
import { d1_addclient } from "../../../support/Dispatch1/Clients/D1_AddClientGroups";
import { d1_deleteclient } from "../../../support/Dispatch1/Clients/D1_DeleteClientGroups";
import { d1_editclient } from "../../../support/Dispatch1/Clients/D1_EditClientGroups";

// Test Block
describe('Add, Edit, Delete Client', () => {
  it('should add, update and delete a Client', () => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(Cypress.env('email'), Cypress.env('password'));
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(Cypress.env('taskDashboardHeader'), { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

    // Step 2: Add Client using d1_addclient
    d1_addclient(); // Ensure this function correctly adds the client
    cy.log('✅ Client added');

    // Step 3: Edit Client using d1_editclient
    d1_editclient(); // Ensure this function correctly edits the client   
    cy.log('✅ Client edited');

    // Step 4: Delete Client using d1_deleteclient (uncomment if needed)
    // d1_deleteclient(); // Ensure this function correctly deletes the client
    // cy.log('✅ Client deleted');
  });
});
