//  Cypress & Environment
import { elements } from "../../../support/Elements/elements";
const el = elements();
const env = Cypress.env(); 

//  Feature Support Functions
import { login } from "../../../support/Login/D1_LoginGroups";
import { d1AddClient } from "../../../support/Dispatch1/Clients/D1_AddClientGroups";
import { d1DeleteClient } from "../../../support/Dispatch1/Clients/D1_DeleteClientGroups";
import { d1EditClient } from "../../../support/Dispatch1/Clients/D1_EditClientGroups";

// Test Block
describe('Add, Edit, Delete Client', () => {
  it('should add, update and delete a Client', () => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(env.email, env.password);
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(el.taskDashboardHeader, { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

    //Clean up any existing clients before starting
     d1DeleteClient(); // Ensure this function correctly deletes the client
    cy.log('✅ Client deleted');

    // Step 2: Add Client using d1_addclient
    d1AddClient(); // Ensure this function correctly adds the client
    cy.log('✅ Client added');

    // Step 3: Edit Client using d1_editclient
    d1EditClient(); // Ensure this function correctly edits the client   
    cy.log('✅ Client edited');

    // Step 4: Delete Client using d1_deleteclient (uncomment if needed)
    // d1_deleteclient(); // Ensure this function correctly deletes the client
    // cy.log('✅ Client deleted');
  });
});
