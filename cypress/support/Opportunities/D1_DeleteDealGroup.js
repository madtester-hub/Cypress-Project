//  Cypress & Environment
const env = Cypress.env(); 

export function delete_deal() {
  cy.wait(5000);

  // Step 1: Go to Deals page
  cy.visit(env.Deals.DealsPageURL, { timeout: 60000 });
  cy.log('✅ Successfully navigated to Deals page');

  // Step 2: Ensure header appears
  cy.get(env.Deals.DealPageHeader, { timeout: 60000 })
    .contains('Deal')
    .should('be.visible');
  cy.log('✅ Deal page header is visible');

  cy.get(env.Deals.DealSearchInput, { timeout: 60000 })
    .should('be.visible')
    .type('Cypress Test Deal', { force: true })
    .type('{enter}');
  cy.log('✅ Deal search input is visible and deal name entered');

  // Wait briefly for search results to load
  cy.wait(3000);

  // Step 3: Conditional check – if deal found, delete; else log
  cy.get('body').then($body => {
    if ($body.find(env.Deals.DeleteDealButton).length > 0) {
      // ✅ Deal found – proceed with deletion
      cy.log('✅ Deal found, proceeding with deletion');

      cy.get(env.Deals.DeleteDealButton, { timeout: 60000 }).click();

      cy.get(env.Deals.ConfirmDeleteButton, { timeout: 60000 })
        .should('be.visible')
        .click();
      cy.log('✅ Successfully Clicked Delete Deal Button');

      cy.contains(env.Deals.DealDeletionSuccessMessage, { timeout: 60000 })
        .should('be.visible');
      cy.log('✅ Deal deletion success message is visible');

      // Step 4: Ensure success message disappears before proceeding
      cy.contains(env.Deals.DealDeletionSuccessMessage, { timeout: 60000 })
        .should('not.exist');
      cy.log('✅ Verified success message disappeared');

    } else {
      // Deal not found – log and exit
      cy.log('❌ Deal not found. No deletion needed.');
    }
  });
}
