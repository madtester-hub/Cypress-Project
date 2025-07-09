//  Cypress & Environment
import 'cypress-wait-until';
const env = Cypress.env(); 

//  Feature Support Functions
import { add_activity } from '../../../support/Dispatch1/Delivery/D1_AddActivityGroups';
import { add_schedule } from '../../../support/Dispatch1/Delivery/D1_AddScheduleGroups';
import { add_site } from '../../../support/Dispatch1/Delivery/D1_AddSiteGroups';
import { add_ticket } from '../../../support/Dispatch1/Delivery/D1_AddTicketGroups';
import { edit_ticket } from '../../../support/Dispatch1/Delivery/D1_EditTicketGroups';
import { login } from '../../support/Login/D1_LoginGroups';
import { navigate_contract } from '../../../support/Dispatch1/Delivery/D1_ContractGroups';

//  Test block
describe('Automatic task update', () => {
  it('should show toast message for Automatic task update', () => {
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
    add_ticket();
    cy.log('✅ Ticket added');

    // Step 4: Edit the ticket
    edit_ticket();
    cy.log('✅ Ticket edited');

    // Step 5: Add site
    add_site();
    cy.log('✅ Site added');

    // Step 6: Add activity
    add_activity();
    cy.log('✅ Activity added');

    // Step 7: Add schedule
    add_schedule();
    cy.log('✅ Schedule added');
  });
});
