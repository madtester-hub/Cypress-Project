// Cypress & Environment
import 'cypress-wait-until';
import { elements } from "../../../support/Elements/elements";
const el = elements();
const env = Cypress.env(); 

// Feature Support Functions
import { addActivity } from '../../../support/Dispatch1/Delivery/D1_AddActivityGroups';
import { addSchedule } from '../../../support/Dispatch1/Delivery/D1_AddScheduleGroups';
import { addSite } from '../../../support/Dispatch1/Delivery/D1_AddSiteGroups';
import { addTicket } from '../../../support/Dispatch1/Delivery/D1_AddTicketGroups';
import { editPo } from '../../../support/Dispatch1/Delivery/D1_EditPOGroup';
import { editTicket } from '../../../support/Dispatch1/Delivery/D1_EditTicketGroups';
import { login } from '../../../support/Login/D1_LoginGroups';
import { navigateContract } from '../../../support/Dispatch1/Delivery/D1_ContractGroups';
import { poActivities2 } from '../../../support/Dispatch1/Delivery/D1_POActivities2Groups';
import { poAssignTech } from '../../../support/Dispatch1/Delivery/D1_POAssignTechGroups';
import { poDeliverables } from '../../../support/Dispatch1/Delivery/D1_PODeliverablesGroups';
import { poScope } from '../../../support/Dispatch1/Delivery/D1_POScopeGroups';
import { ticketFinancials } from '../../../support/Dispatch1/Delivery/D1_TicketFinancialsGroup';
import { totalAssignedCostMargin } from '../../../support/Dispatch1/Delivery/D1_TotalAssignedCostAddMarginGroups';

// Test block
describe('Verify ticket Financials', () => {
  it('should verify Ticket Total Price and Total Authorized Cost', () => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(env.email, env.password);
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(el.taskDashboardHeader, { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

    // Step 2: Navigate to contract
    navigateContract();
    cy.log('✅ Navigated to contract');

    // Step 3: Add a new ticket
    addTicket();
    cy.log('✅ Ticket added');

    // Step 4: Edit the ticket
    editTicket();
    cy.log('✅ Ticket edited');

    // Step 5: Add site
    addSite();
    cy.log('✅ Site added');

    // Step 6: Add activity
    addActivity();
    cy.log('✅ Activity added');

    // Step 7: Add schedule
    addSchedule();
    cy.log('✅ Schedule added');

    // Step 8: Click on Buy tab
    editPo();
    cy.log('✅ Buy tab clicked');

    // Step 9: Add PO Scope
    poScope();
    cy.log('✅ PO Scope added');

    // Step 10: Add PO Activity
    poActivities2();
    cy.log('✅ PO Activity added');

    // Step 11: Add PO Deliverables
    poDeliverables();
    cy.log('✅ PO Deliverables added');

    // Step 12: Assign Technician
    poAssignTech();
    cy.log('✅ PO Assigned Technician');

    // Step 13: Verify Ticket Financials
    ticketFinancials();
    cy.log('✅ Ticket financials verified');

    // Step 14: Verify Total Assigned Cost with Margin
    totalAssignedCostMargin();
    cy.log('✅ Total Assigned Cost with Margin verified');

    cy.wait(3000); // Wait for any asynchronous operations to complete
    cy.log('✅ Test completed successfully');
  });
});
