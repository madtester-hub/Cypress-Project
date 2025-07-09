//  Cypress & Environment
const env = Cypress.env(); 

export function d1_deletevendorrates() {
  cy.visit('https://core.dispatch1.com/vendors'); // Navigate to the Vendors page
cy.wait(3000);

//search for the vendor and click on it
cy.get(env.vendorSearchField, { timeout: 60000 }).type('Cypress Test Vendor edit').type('{enter}');
cy.wait(3000);

//Click on Vendor name in the search results
cy.get('[headers="table-header-0-0-1"] > .ng-star-inserted', { timeout: 60000 })
  .should('be.visible')
  .contains('Cypress Test Vendor edit') // Ensure the vendor name is visible
  .click({ force: true });    

  // Step 1: Visit vendor profile
cy.contains('.vendor-name', 'Cypress Test Vendor edit', { timeout: 60000 }).should('be.visible');
  cy.log('✅ Vendor profile loaded successfully');

  // Step 2: Open Vendor Rates section
  cy.contains('button', 'Vendor Rates', { timeout: 60000 }).click();

// Step 3: Click delete icon in the first row
cy.get('tbody tr', { timeout: 60000 }).first().within(() => {
    cy.get('mat-icon')
      .contains('delete')
      .parents('button')
      .should('be.visible')
      .click({ force: true });
  });
    cy.log('✅ Delete icon clicked successfully');

// Step 4: Confirm delete action in the modal
cy.get('[buttontype="danger"] > .danger', { timeout: 60000 })
    .should('exist')
    .click({ force: true });
  cy.log('✅ Delete action confirmed successfully');


  // Step 5: Confirm success message appears
  cy.get(env.vendorRates.ToastMessageContainer, { timeout: 60000 })
    .should('be.visible')
    .contains('Deleted successfully');
  cy.log('✅ Success: Vendor rates deleted');

  // Step 6: Wait and confirm toast disappears
  cy.wait(2000); // Allow toast to auto-dismiss (adjust if needed)
  cy.get(env.vendorRates.ToastMessageContainer, { timeout: 10000 }).should('not.exist');
  cy.log('✅ Success message disappeared successfully');
}
