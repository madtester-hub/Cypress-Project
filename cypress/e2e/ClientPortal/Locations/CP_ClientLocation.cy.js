//  Cypress & Environment
import { elements } from "../../../support/Elements/elements";
const el = elements();
const env = Cypress.env(); 

//  Feature Support Functions
import { cpAddClientLocation } from '../../../support/ClientPortal/Locations/CP_AddClientLocationGroups';
import { cpEditDeleteLocation } from '../../../support/ClientPortal/Locations/CP_EditDeleteLocationGroups';
import { cpLogin} from '../../../support/ClientPortal/Login/CP_LoginGroups';
import { cpDeleteLocation } from '../../../support/ClientPortal/Locations/CP_DeleteClientLocationGroups';

//  Test block
describe('Client Portal - Add location', () => {
  it('should successfully add a new location through the Client Portal', () => {
    cy.viewport(1920, 1080);

    // Step 1: Log in to the Client Portal
    cpLogin(env.email, env.password);
    cy.log('✅ Successfully logged in');

    // Step 2: Wait for the dashboard to load
    cy.get(el.clientPortal.dashboard, { timeout: 50000 }).should('be.visible');
    cy.log('✅ Dashboard is visible');

        //clean up any existing locations
    cpDeleteLocation();
    cy.log('✅ Existing locations cleaned up'); 
    // Step 3: Add a new location
    cpAddClientLocation();
    cy.log('✅ Location added via Locations tab');

        //clean up any existing locations
    cpDeleteLocation();
    cy.log('✅ Existing locations cleaned up'); 

    // // Step 4: Edit and delete location
    // cpEditDeleteLocation();
    // cy.log('✅ Location edited and deleted successfully');
  });
});
