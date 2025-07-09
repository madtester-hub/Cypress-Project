//  Cypress & Environment
import 'cypress-wait-until';
const env = Cypress.env(); 

//  Feature Support Functions
import { login } from "../../../support/Login/D1_LoginGroups";
import { navigate_contract } from '../../../support/Dispatch1/Delivery/D1_ContractGroups';
import { add_ticketendclient } from '../../../support/Dispatch1/Delivery/D1_AddTicketEndClientGroup';


//  Test block
describe('Add ticket, Select End Client', () => {
    
  it('should add ticket, should select valid end client', () => {
    cy.viewport(1920, 1080);
    
        // Step 1: Perform login
    login(Cypress.env('email'), Cypress.env('password'));
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(Cypress.env('taskDashboardHeader'), { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

    // Step 2: Navigate to contract
    navigate_contract();
    cy.log('✅ Navigated to contract');

    // Step 3: Add a new ticket
    add_ticketendclient();
    cy.log('✅ Ticket added');

  });
});
