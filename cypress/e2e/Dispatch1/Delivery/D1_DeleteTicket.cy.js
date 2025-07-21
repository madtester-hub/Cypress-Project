import { elements } from "../../../support/Elements/elements";
import { login } from "../../../support/Login/D1_LoginGroups";
import { deleteTicketByName } from "../../../support/Dispatch1/Delivery/DeleteHelpers";


const el = elements();
const env = Cypress.env();

// Constants
const testTicketName = 'Cypress Test Ticket';

describe('Delete Staged Ticket', () => {
  it('should delete a staged ticket successfully', () => {
    cy.viewport(1920, 1080);

    cy.log('🔐 Logging in');
    login(env.email, env.password);

    cy.log('✅ Successfully logged in, waiting for dashboard');
    cy.get(el.taskDashboardHeader, { timeout: 60000 })
      .should('be.visible')
      .and('contain', 'Task Dashboard');

    cy.log(`🔍 Deleting ticket with name: ${testTicketName}`);
    deleteTicketByName(testTicketName);

    cy.log('✅ Ticket deletion script completed');
  });
});
