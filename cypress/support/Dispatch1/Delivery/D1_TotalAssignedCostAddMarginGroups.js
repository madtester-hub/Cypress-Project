// Cypress & Environment
const env = Cypress.env(); 

export function totalAssignedCost_Margin() {
  const expectedPrice = '$60.00';
  const totalAssignedCost = '$45.00';

  // Compute margin percentage: ((Price - Cost) / Price) * 100
  const price = parseFloat(expectedPrice.replace('$', ''));
  const cost = parseFloat(totalAssignedCost.replace('$', ''));
  const computedMargin = ((price - cost) / price * 100).toFixed(2) + '%';

  cy.reload(); // Refresh the page to ensure all elements are loaded

  cy.visit(env.ticketFinancials.TicketsListURL);

  cy.wait(5000);
  cy.get(env.editTicket.SearchInput)
    .should('be.visible')
    .then(($input) => {
      if ($input.val().trim().length > 0) {
        cy.wrap($input).clear();
      }
    })
    .type('Cypress Test Ticket');

  cy.get(env.editTicket.Row, { timeout: 5000 }).should('have.length.greaterThan', 0);

  cy.intercept('GET', '**/tickets?*').as('fetchTickets');
  cy.wait('@fetchTickets');

  cy.get(env.editTicket.Row)
    .should('have.length.above', 0);

  cy.get(env.editTicket.Row, { timeout: 5000 }).first()
    .find(env.editTicket.Link)
    .should('be.visible');

  // Verify Total Price
  cy.get(env.ticketFinancials.TotalPriceHeader, { timeout: 60000 })
    .invoke('text')
    .then((text) => {
      expect(text.trim()).to.eq(expectedPrice);
    });

  // Verify Total Assigned Cost
  cy.get(env.ticketFinancials.TotalAuthCostHeader, { timeout: 60000 })
    .invoke('text')
    .then((text) => {
      expect(text.trim()).to.eq(totalAssignedCost);
    });

  // Verify Computed Margin
  cy.get(env.ticketFinancials.MarginHeader, { timeout: 60000 })
    .invoke('text')
    .then((text) => {
      expect(text.trim()).to.eq(computedMargin);
    });
}
