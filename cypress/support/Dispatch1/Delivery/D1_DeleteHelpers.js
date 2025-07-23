import { elements } from "../../Elements/elements";
const el = elements();
const contractUrl = 'https://core.dispatch1.com/delivery/contract-detail/client/10001/contract/2706/tickets';
const testTicketName = 'Cypress Test Ticket';

export function deleteTicketByName() {
  cy.log('📄 Navigating to Tickets page');
  cy.visit(contractUrl);
  cy.wait(5000);

  cy.log(`🔍 Searching for ticket: ${testTicketName}`);

  cy.get(el.editTicket.searchInput, { timeout: 60000 })
    .should('be.visible')
    .then(($input) => {
      if ($input.val().trim().length > 0) {
        cy.wrap($input).clear();
      }
    })
    .type(testTicketName);

  cy.intercept('GET', '**/tickets?*').as('fetchTickets');
  cy.wait('@fetchTickets');

  cy.get(el.editTicket.row, { timeout: 10000 })
    .should('have.length.greaterThan', 0)
    .first()
    .find(el.editTicket.link)
    .should('be.visible');

    cy.wait(5000);

  checkDeleteIconAndProceed(5); // Max 5 retries
}

function checkDeleteIconAndProceed(retries) {
  cy.log(`🔄 Checking for delete icon (attempt ${6 - retries}/5)`);

  cy.get('app-ticket-deletion-action.ng-star-inserted > .ng-star-inserted > button > .mat-icon', { timeout: 4000 })
    .should('have.length.greaterThan', 0)
    .then(($icons) => {
      const $visibleIcons = $icons.filter(':visible');
      if ($visibleIcons.length > 0) {
        cy.wrap($visibleIcons[0]).click();

        cy.log('🗑️ Delete icon found and clicked');

        cy.get('input[formcontrolname="title"]').clear().type('Test');
        cy.get('textarea[formcontrolname="description"]').clear().type('Test');

        cy.contains('button.danger', 'Delete')
          .should('be.enabled')
          .click({ force: true });

        cy.log('✅ Ticket deletion confirmed');
      } else if (retries > 1) {
        cy.wait(1000).then(() => checkDeleteIconAndProceed(retries - 1));
      } 
      cy.wait(5000);
    });
}

