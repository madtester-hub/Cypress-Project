import { elements } from "../../Elements/elements";
const el = elements();
const contractUrl = 'https://core.dispatch1.com/delivery/contract-detail/client/10001/contract/2706/tickets';

export function deleteTicketByName(ticketName) {
    cy.log('📄 Navigating to Tickets page');
    cy.visit(contractUrl);
    cy.wait(5000);

  cy.log(`🔍 Searching for ticket: ${ticketName}`);

  cy.get(el.editTicket.searchInput, { timeout: 60000 })
    .should('be.visible')
    .then(($input) => {
      if ($input.val().trim().length > 0) {
        cy.wrap($input).clear();
      }
    })
    .type(ticketName);

  cy.intercept('GET', '**/tickets?*').as('fetchTickets');
  cy.wait('@fetchTickets');

  cy.get(el.editTicket.row, { timeout: 10000 })
    .should('have.length.greaterThan', 0)
    .first()
    .find(el.editTicket.link)
    .should('be.visible');

  checkDeleteIconAndProceed(5); // Max 5 retries
}

function checkDeleteIconAndProceed(retries) {
  cy.log(`🔄 Checking for delete icon (attempt ${6 - retries}/5)`);

  cy.get('tbody tr:nth-child(1) td:nth-child(14) fieldflow-icon-button button', { timeout: 4000 })
    .then(($btn) => {
      if ($btn.length > 0 && $btn.is(':visible')) {
        cy.wrap($btn)
          .should('be.visible')
          .click();

        cy.log('🗑️ Delete icon found and clicked');

        cy.get('input[formcontrolname="title"]').clear().type('Test');
        cy.get('textarea[formcontrolname="description"]').clear().type('Test');

        cy.contains('button.danger', 'Delete')
          .should('be.enabled')
          .click();

        cy.log('✅ Ticket deletion confirmed');
      } else if (retries > 1) {
        cy.wait(1000).then(() => checkDeleteIconAndProceed(retries - 1));
      } else {
        throw new Error('❌ Delete icon not found after multiple attempts.');
      }
    });
}
