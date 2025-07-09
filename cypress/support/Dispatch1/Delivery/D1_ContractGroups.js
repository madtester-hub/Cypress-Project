//  Cypress & Environment
const env = Cypress.env(); 

export function navigate_contract() {
  // Step 1: Navigate to the contract details page
  cy.visit(env.contract.DetailsPage);

  // Step 2: Ensure the page is fully loaded
  cy.get(env.contract.Header, { timeout: 60000 })
    .should('be.visible')
    .and('contain', 'Contract Details');
}
