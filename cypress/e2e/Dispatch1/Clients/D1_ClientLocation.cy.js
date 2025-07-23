//  Cypress & Environment
import { elements } from "../../../support/Elements/elements";
const el = elements();
const env = Cypress.env(); 

//  Feature Support Functions
import { d1AddLocation } from '../../../support/Dispatch1/Clients/D1_AddLocationGroups';
import { d1DeleteLocation } from '../../../support/Dispatch1/Clients/D1_DeleteLocationGroups';
import { d1EditLocation } from '../../../support/Dispatch1/Clients/D1_EditLocationGroups';
import { d1AddClient } from "../../../support/Dispatch1/Clients/D1_AddClientGroups";
import { d1DeleteClient } from "../../../support/Dispatch1/Clients/D1_DeleteClientGroups";
import { d1EditClient } from "../../../support/Dispatch1/Clients/D1_EditClientGroups";
import { login } from "../../../support/Login/D1_LoginGroups";

//  Test block
describe('Add, Edit, Delete Location', () => {
  it('should add, update, and delete a Location', () => {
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

    // Clean up any existing locations before starting
    d1DeleteLocation(); 

    // Step 2: Add location
    d1AddLocation(); 
    cy.log('✅ Location added');

    // Step 3: Edit location (Optional)
    d1EditLocation();
    cy.log('✅ Location edited');

    // Step 4: Delete location
    d1DeleteLocation();
    cy.log('✅ Location deleted');
  });
});
