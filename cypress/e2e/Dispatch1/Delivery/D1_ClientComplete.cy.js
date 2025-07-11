// Cypress & Environment
const env = Cypress.env(); 

// Feature Support Functions (Alphabetized)
import { add_ticket } from '../../../support/Dispatch1/Delivery/D1_AddTicketGroups';
import { edit_ticket } from '../../../support/Dispatch1/Delivery/D1_EditTicketGroups';
import { login } from '../../../support/Login/D1_LoginGroups';
import { navigate_contract } from '../../../support/Dispatch1/Delivery/D1_ContractGroups';
import { taskManagerPin } from '../../../support/Dispatch1/Delivery/D1_TaskManagerPinGroups';
import { tasksUpdate } from '../../../support/Dispatch1/Delivery/D1_TasksUpdateGroup';

describe('Add ticket and complete Task workflow', () => {
  it('should add a ticket, edit it, pin Task Manager, and complete tasks', () => {
    cy.viewport(1920, 1080);

    // Step 1: Perform login
    login(env.email, env.password);
    cy.log('✅ Login - Successful');

    // Step 2: Wait for Task Dashboard to load
    cy.get(env.taskDashboardHeader, { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");
    cy.log('✅ Task Dashboard - Loaded');

    // Step 3: Navigate to contract
    navigate_contract();
    cy.log('✅ Contract - Navigated');

    // Step 4: Add a new ticket
    add_ticket();
    cy.log('✅ Ticket - Added');

    // Step 5: Edit the ticket
    edit_ticket();
    cy.log('✅ Ticket - Edited');

    // Step 6: Pin the Task Manager sidebar
    taskManagerPin();
    cy.log('✅ Task Manager - Sidebar pinned');

    // Step 7: Update and complete all tasks
    tasksUpdate();
    cy.log('✅ Tasks - Updated and completed');

  });
});
