import { elements } from "../../../support/Elements/elements";
const el = elements();

export function d1DeleteClient() {
  cy.wait(5000);

  cy.get(el.clientsTabIcon).contains('store').click();
  cy.log('✅ Successfully Clicked Clients');

  cy.get(el.clientsPageHeader).contains('Clients').should('be.visible');
  cy.log('✅ Clients page header is visible');

  cy.get(el.clientSearchField).clear().type('Cypress Test Client');
  cy.log('✅ Cleared and typed in Search field: Cypress Test Client');

  // Check if client exists in the table
  cy.get('body').then(($body) => {
    if ($body.find(el.clientTable + ' td:contains("Cypress Test Client")').length > 0) {
      cy.log('✅ Client "Cypress Test Client" found in table');

      // Edit client
      cy.get(el.editClientButton).contains('edit').click();
      cy.log('✅ Clicked Edit Client icon');

      cy.get(el.editClientPageHeader).contains('Edit Client').should('be.visible');
      cy.log('✅ Edit Client page header is visible');

      cy.get(el.clientNameField)
        .should('be.visible')
        .and('have.value', 'Cypress Test Client')
        .then(($input) => {
          cy.log(`✅ Client Name field is visible and contains: "${$input.val()}"`);
        });

      // Delete client
      cy.get(el.deleteButton).contains('Delete').click();
      cy.log('✅ Clicked Delete button');

      cy.get(el.confirmDeleteButton).contains('Yes').click();
      cy.log('✅ Confirmed deletion by clicking Yes');

      cy.get(el.deleteSuccessMessage, { timeout: 10000 }).should('be.visible');
      cy.log('✅ Verified success message');

      cy.get(el.deleteSuccessMessage, { timeout: 10000 }).should('not.exist');
      cy.log('✅ Verified success message disappeared');

      // Go back and search again to confirm deletion
      cy.get(el.clientsTabIcon).contains('store').click();
      cy.log('✅ Clicked Clients again');

      cy.get(el.clientsPageHeader).contains('Clients').should('be.visible');
      cy.get(el.clientSearchField).clear().type('Cypress Test Client');
      cy.get(el.noRecordsMessage)
        .contains('No records available for the selected filters.')
        .should('be.visible');
      cy.log('✅ Verified that client was deleted successfully');
    } else {
      cy.log('❌ No matching client found. Showing no record message...');
      cy.get(el.noRecordsMessage)
        .contains('No records available for the selected filters.')
        .should('be.visible');
    }
  });
}
