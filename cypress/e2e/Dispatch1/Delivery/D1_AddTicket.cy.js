// Cypress & Environment
import 'cypress-wait-until';
import { elements } from "../../../support/Elements/elements.js";
const el = elements();
const env = Cypress.env(); 

// Feature Support Functions
import { login } from "../../../support/Login/D1_LoginGroups";
import { navigateContract } from '../../../support/Dispatch1/Delivery/D1_ContractGroups';
import { addTicket } from '../../../support/Dispatch1/Delivery/D1_AddTicketGroups';
import { editTicket } from '../../../support/Dispatch1/Delivery/D1_EditTicketGroups';
import { addSite } from '../../../support/Dispatch1/Delivery/D1_AddSiteGroups';
import { addActivity } from '../../../support/Dispatch1/Delivery/D1_AddActivityGroups';
import { addSchedule } from '../../../support/Dispatch1/Delivery/D1_AddScheduleGroups';
import { poScope } from '../../../support/Dispatch1/Delivery/D1_POScopeGroups';
import { poActivities } from '../../../support/Dispatch1/Delivery/D1_POActivitiesGroups';
import { poAssignTech } from '../../../support/Dispatch1/Delivery/D1_POAssignTechGroups';
import { poDeliverables } from '../../../support/Dispatch1/Delivery/D1_PODeliverablesGroups';
import { poReviewTech } from '../../../support/Dispatch1/Delivery/D1_ReviewTechGroups';
import { editPo } from '../../../support/Dispatch1/Delivery/D1_EditPOGroup';

// Test block
describe('Add ticket, update details, PO details, assign and review technician', () => {
    
  it('should add ticket, update details, PO details, assign and review technician', () => {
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

    // Step 13: Add PO Scope
    poScope();
    cy.log('✅ PO Scope added');

    // Step 14: Add PO Activity
    poActivities();
    cy.log('✅ PO Activity added');

    // Step 15: Add PO Deliverables
    poDeliverables();
    cy.log('✅ PO Deliverables added');

    // Step 16: Assign Technician
    poAssignTech();
    cy.log('✅ PO Assigned Technician');

    // Step 17: Review technician
    poReviewTech();
    cy.log('✅ Review technician');
    
  });
});
