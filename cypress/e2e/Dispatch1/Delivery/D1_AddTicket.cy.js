// Cypress Plugins
import 'cypress-wait-until';

// Environment & Selectors
import { elements } from "../../../support/Elements/elements.js";
const el = elements();
const env = Cypress.env(); 

// Core Feature Support
import { login } from "../../../support/Login/D1_LoginGroups";
import { navigateContract } from "../../../support/Dispatch1/Delivery/D1_ContractGroups";
import { addTicket } from "../../../support/Dispatch1/Delivery/D1_AddTicketGroups";
import { editTicket } from "../../../support/Dispatch1/Delivery/D1_EditTicketGroups";
import { addSite } from "../../../support/Dispatch1/Delivery/D1_AddSiteGroups";
import { addActivity } from "../../../support/Dispatch1/Delivery/D1_AddActivityGroups";
import { addSchedule } from "../../../support/Dispatch1/Delivery/D1_AddScheduleGroups";
import { editPo } from "../../../support/Dispatch1/Delivery/D1_EditPOGroup";
import { poScope } from "../../../support/Dispatch1/Delivery/D1_POScopeGroups";
import { poActivities } from "../../../support/Dispatch1/Delivery/D1_POActivitiesGroups";
import { poAssignTech } from "../../../support/Dispatch1/Delivery/D1_POAssignTechGroups";
import { poDeliverables } from "../../../support/Dispatch1/Delivery/D1_PODeliverablesGroups";
import { poReviewTech } from "../../../support/Dispatch1/Delivery/D1_ReviewTechGroups";

// Utility Helpers
import { deleteTicketByName } from "../../../support/Dispatch1/Delivery/D1_DeleteHelpers.js";
import { resetStaged } from "../../../support/Dispatch1/Delivery/D1_ResetStagedGroup";
import { taskManagerPin } from "../../../support/Dispatch1/Delivery/D1_TaskManagerPinGroups";

// Constants
let testTicketName;

describe('Ticket lifecycle: Add, update, assign, review, and cleanup', () => {

  beforeEach(() => {
    cy.viewport(1920, 1080);

    // Generate unique ticket name
    testTicketName = `Cypress Test Ticket ${Date.now()}`;
    Cypress.env('ticketName', testTicketName);

    cy.log('🔐 Logging in');
    login(env.email, env.password);

    cy.log('✅ Waiting for dashboard');
    cy.get(el.taskDashboardHeader, { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");
  });

  it('should add ticket, update details, PO details, assign and review technician', () => {
    navigateContract();
    cy.log('✅ Navigated to contract');

    addTicket();
    cy.log('✅ Ticket added');

    editTicket();
    cy.log('✅ Ticket edited');

    addSite();
    cy.log('✅ Site added');

    addActivity();
    cy.log('✅ Activity added');

    addSchedule();
    cy.log('✅ Schedule added');

    editPo();
    cy.log('✅ Buy tab clicked');

    poScope();
    cy.log('✅ PO Scope added');

    poActivities();
    cy.log('✅ PO Activity added');

    poDeliverables();
    cy.log('✅ PO Deliverables added');

    poAssignTech();
    cy.log('✅ Technician assigned');

    poReviewTech();
    cy.log('✅ Technician reviewed');
  });

  after(() => {
    navigateContract();
    cy.log('✅ Navigated to contract');

    editTicket();
    cy.log('✏️ Ticket opened for editing');

    taskManagerPin();
    cy.log('📌 Task Manager sidebar pinned');

    resetStaged();
    cy.log('🔄 Task status reset');

    // Delete the ticket
    deleteTicketByName(testTicketName);
    cy.log(`🗑️ Deleted ticket: ${testTicketName}`);

    cy.log('✅ Ticket deletion process completed');    
  });

});
