//  Cypress & Environment
import 'cypress-wait-until';
const env = Cypress.env(); 

//  Feature Support Functions
import { cp_addclientlocation } from '../../../support/ClientPortal/Locations/CP_AddClientLocationGroups';
import { cp_editdeletelocation } from '../../../support/ClientPortal/Locations/CP_EditDeleteLocationGroups';
import { cp_login } from '../../../support/ClientPortal/Login/CP_LoginGroups';
import { cp_deletelocation } from '../../../support/ClientPortal/Locations/CP_DeleteClientLocationGroups';

//  Test block
describe('Client Portal - Add location', () => {
  it('should successfully add a new location through the Client Portal', () => {
    cy.viewport(1920, 1080);

    // Step 1: Log in to the Client Portal
    cp_login(env.email, env.password);
    cy.log('✅ Successfully logged in');

    // Step 2: Wait for the dashboard to load
    cy.get(env.clientPortal.Dashboard, { timeout: 50000 }).should('be.visible');
    cy.log('✅ Dashboard is visible');

    //clean up any existing locations
    cp_deletelocation();
    cy.log('✅ Existing locations cleaned up'); 

    // Step 3: Add a new location
    cp_addclientlocation();
    cy.log('✅ Location added via Locations tab');

        //clean up any existing locations
    cp_deletelocation();
    cy.log('✅ Existing locations cleaned up'); 

    // // Step 4: Edit and delete location
    // cp_editdeletelocation();
    // cy.log('✅ Location edited and deleted successfully');
  });
});
