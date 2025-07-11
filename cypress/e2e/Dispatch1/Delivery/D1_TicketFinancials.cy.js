//  Cypress & Environment
import 'cypress-wait-until';
const env = Cypress.env(); 

// Feature Support Functions
import { add_activity } from '../../../support/Dispatch1/Delivery/D1_AddActivityGroups';
import { add_schedule } from '../../../support/Dispatch1/Delivery/D1_AddScheduleGroups';
import { add_site } from '../../../support/Dispatch1/Delivery/D1_AddSiteGroups';
import { add_ticket } from '../../../support/Dispatch1/Delivery/D1_AddTicketGroups';
import { edit_po } from '../../../support/Dispatch1/Delivery/D1_EditPOGroup';
import { edit_ticket } from '../../../support/Dispatch1/Delivery/D1_EditTicketGroups';
import { login } from '../../../support/Login/D1_LoginGroups';
import { navigate_contract } from '../../../support/Dispatch1/Delivery/D1_ContractGroups';
import { po_activities2 } from '../../../support/Dispatch1/Delivery/D1_POActivities2Groups';
import { po_assigntech } from '../../../support/Dispatch1/Delivery/D1_POAssignTechGroups';
import { po_deliverables } from '../../../support/Dispatch1/Delivery/D1_PODeliverablesGroups';
import { po_scope } from '../../../support/Dispatch1/Delivery/D1_POScopeGroups';
import { ticket_financials } from '../../../support/Dispatch1/Delivery/D1_TicketFinancialsGroup';
import { totalAssignedCost_Margin } from '../../../support/Dispatch1/Delivery/D1_TotalAssignedCostAddMarginGroups';


//  Test block
describe('Verify ticket Financials', () => {
  it('should verify Ticket Total Price and Total Authorized Cost', () => {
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

    // Step 8: Click on Buy tab
    edit_po();
    cy.log('✅ Buy tab clicked');

    // Step 13: Add PO Scope
    po_scope();
    cy.log('✅ PO Scope added');

    // Step 14: Add PO Activity
    po_activities2();
    cy.log('✅ PO Activity added');

    // Step 15: Add PO Deliverables
    po_deliverables();
    cy.log('✅ PO Deliverables added');

    // Step 16: Assign Technician
    po_assigntech();
    cy.log('✅ PO Assigned Technician');

    // Step 17: Verify Ticket Financials
    ticket_financials();
    cy.log('✅ Ticket financials verified');

    // Step 18: Verify Total Assigned Cost with Margin
    totalAssignedCost_Margin();
    cy.log('✅ Total Assigned Cost with Margin verified');

    cy.wait(3000); // Wait for any asynchronous operations to complete
    cy.log('✅ Test completed successfully');
  });
});
