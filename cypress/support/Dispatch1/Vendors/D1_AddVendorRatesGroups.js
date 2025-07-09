//  Cypress & Environment
const env = Cypress.env(); 

export function d1_addvendorrates() {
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
  cy.contains('button', 'Add Vendor Rates', { timeout: 60000 }).should('be.visible').click();
  cy.contains('Add Vendor Rate Details', { timeout: 60000 }).should('be.visible').click();
  cy.log('✅ Add Vendor Rate Details modal opened successfully');

  // Step 3: Select Country
  cy.get(env.vendorRates.CountryDropdown, { timeout: 60000 })
    .should('be.visible')
    .type('United States');
  cy.get(env.vendorRates.UnitedStates, { timeout: 60000 }).should('be.visible').click();
  cy.log('✅ Country selected successfully');

  // Step 4: Select Currency
  cy.get(env.vendorRates.CurrencyDropdown, { timeout: 60000 })
    .should('be.visible')
    .click()
    .type('USD', { delay: 100 })
    .type('{downarrow}')
    .type('{enter}');
  // cy.get(env.vendorRatesUSD).should('be.visible').click();
  cy.log('✅ Currency selected successfully');

  // Step 5: Fill in rate fields
  cy.get(env.vendorRates.HoursOfBaseRate).click({ force: true }).type('10');
  cy.get(env.vendorRates.StandardHourlyRate).click({ force: true }).type('10');
  cy.get(env.vendorRates.StandardBaseHourlyRate).click({ force: true }).type('10');
  cy.get(env.vendorRates.StandardAdditionalHoursRate).click({ force: true }).type('10');
  cy.log('✅ Rate fields filled successfully');

  // Step 6: Save
  cy.contains('button', 'Save').should('be.enabled').click();
  cy.log('✅ Save button clicked successfully');

  // Step 7: Confirm success message
  cy.get(env.vendorRates.ToastMessageContainer, { timeout: 10000 })
    .should('be.visible')
    .contains('Vendor rates added successfully');
  cy.log('✅ Success: Vendor rates added');

  // Step 8: Confirm success message disappears
  cy.get(env.vendorRates.ToastMessageContainer, { timeout: 10000 })
    .should('not.exist');
  cy.log('✅ Success message disappeared successfully');
}
