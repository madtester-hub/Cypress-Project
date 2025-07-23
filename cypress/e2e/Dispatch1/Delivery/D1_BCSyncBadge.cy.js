// Cypress & Environment
import 'cypress-wait-until';
import { elements } from "../../../support/Elements/elements";
const el = elements();
const env = Cypress.env(); 

// Feature Support Functions (alphabetically)
import { activityBcSync } from '../../../support/Dispatch1/Delivery/D1_ActivityBCSyncGroups';
import { addActivity } from '../../../support/Dispatch1/Delivery/D1_AddActivityGroups';
import { addSchedule } from '../../../support/Dispatch1/Delivery/D1_AddScheduleGroups';
import { addSite } from '../../../support/Dispatch1/Delivery/D1_AddSiteGroups';
import { addTicket } from '../../../support/Dispatch1/Delivery/D1_AddTicketGroups';
import { addTicketBcSync } from '../../../support/Dispatch1/Delivery/D1_AddTicketBCSyncGroups';
import { editTicket } from '../../../support/Dispatch1/Delivery/D1_EditTicketGroups';
import { login } from '../../../support/Login/D1_LoginGroups';
import { navigateContract } from '../../../support/Dispatch1/Delivery/D1_ContractGroups';
import { poActivities } from '../../../support/Dispatch1/Delivery/D1_POActivitiesGroups';
import { poAssignTech } from '../../../support/Dispatch1/Delivery/D1_POAssignTechGroups';
import { poDeliverables } from '../../../support/Dispatch1/Delivery/D1_PODeliverablesGroups';
import { poScope } from '../../../support/Dispatch1/Delivery/D1_POScopeGroups';
import { poDetailsBcSync } from '../../../support/Dispatch1/Delivery/D1_PODetailsBCSyncGroups';
import { searchPageBCSync } from '../../../support/Dispatch1/Delivery/D1_SearchPageBCSyncGroups';

// Test block
describe('BC Sync Badge', () => {
  it('should show BC Sync Badge properly', () => {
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

    // Step 5: Verify Ticket BC Sync badge
    addTicketBcSync();
    cy.log('✅ Ticket BC Sync badge is visible');

    // Step 6: Add site
    addSite();
    cy.log('✅ Site added');

    // Step 7: Add activity
    addActivity();
    cy.log('✅ Activity added');

    // Step 8: Verify Activity BC Sync badge
    activityBcSync();
    cy.log('✅ Activity BC Sync badge is visible');

    // Step 9: Add schedule
    addSchedule();
    cy.log('✅ Schedule added');

    // Step 10: Click on Buy tab
    cy.get(el.buyTabIcon)
      .contains(el.buyTabText)
      .should('be.visible')
      .click();

    // Step 11: Wait until the page loads completely
    cy.contains(el.stagedLabel, 'Staged', { timeout: 10000 })
      .should('be.visible');

    // Step 12: Click on Edit PO button
    cy.get(el.editPoIcon)
      .contains('edit')
      .first()
      .click();

    // Step 13: Ensure modal appears
    cy.get(el.modalContainerLg, { timeout: 20000 })
      .should('exist')
      .and('be.visible');

    // Step 14: Ensure modal header appears
    cy.get(el.modalHeaderPo)
      .should('contain', 'Edit PO/WO');

    // Step 15: Add PO Scope
    poScope();
    cy.log('✅ PO Scope added');

    // Step 16: Add PO Activity
    poActivities();
    cy.log('✅ PO Activity added');

    // Step 17: Add PO Deliverables
    poDeliverables();
    cy.log('✅ PO Deliverables added');

    // Step 18: Assign Technician
    poAssignTech();
    cy.log('✅ PO Assigned Technician');

    // Step 19: Verify PO Details BC Sync badge
    poDetailsBcSync();
    cy.log('✅ PO Details BC Sync badge is visible');

    // Step 20: Navigate to contract again
    navigateContract();
    cy.log('✅ Navigated to contract');

    // Step 21: Verify BC Sync on Search Page
    searchPageBCSync();
    cy.log('✅ BC Sync badge is visible in search page');
  });
});
