//  Cypress & Environment
const env = Cypress.env(); 

export function d1_editvendorrates() {
  cy.visit('https://core.dispatch1.com/vendors'); // Navigate to the Vendors page
cy.wait(5000);

//search for the vendor and click on it
cy.get(env.vendorSearchField, { timeout: 60000 }).type('Cypress Test Vendor edit').type('{enter}');
cy.wait(5000);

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

  // Step 3: Click edit icon in the first row (use a more stable selector if available)
  cy.get('tbody tr').first().within(() => {
    cy.get('button')
      .contains('border_color')  // Select the button containing the "border_color" icon
      .should('be.visible')
      .click();
  });
  
  // Step 4: Confirm edit modal
  cy.contains('Edit Vendor Rate Details', { timeout: 60000 }).should('be.visible');
  cy.wait(500); // Optional short wait to ensure modal is rendered
  cy.log('✅ Edit Vendor Rate Details modal opened successfully');

  cy.wait(1000); // Optional short wait to ensure modal is rendered

  // Step 5: Enter comments
  cy.get(env.vendorRates.Comments, { timeout: 60000 }).scrollIntoView().type('Cypress Test Comment');        
  cy.log('✅ Comment entered successfully');

  // Step 6: Click Save
  cy.contains('button', 'Save').should('be.enabled').click();
  cy.log('✅ Save button clicked successfully');

  // Step 7: Confirm success message
  cy.get(env.vendorRates.ToastMessageContainer, { timeout: 60000 })
    .should('be.visible')
    .contains('Vendor rates updated successfully');
  cy.log('✅ Success: Vendor rates updated');

  // Step 8: Confirm success message disappears
  cy.wait(2000); // Allow time for toast to disappear
  cy.get(env.vendorRates.ToastMessageContainer, { timeout: 60000 }).should('not.exist');
  cy.log('✅ Success message disappeared successfully');
}
