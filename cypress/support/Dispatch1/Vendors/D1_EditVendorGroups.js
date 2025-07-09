//  Cypress & Environment
const env = Cypress.env(); 

export function d1_editvendor() {
  cy.visit('https://core.dispatch1.com/vendors'); // Navigate to the Vendors page
// Step 3: Search for a vendor
// cy.get(env.vendorNameInput).eq(0).type('Cypress Test Vendor').type('{enter}');
cy.get(env.vendorSearchField, { timeout: 60000 }).type('Cypress Test Vendor').type('{enter}');

// Wait for the search results to load
cy.wait(3000);
cy.get(env.vendorEditButton, { timeout: 60000 }).click();

cy.wait(3000);

  // Step 4: Ensure header appears
  cy.get(env.addVendorHeader, { timeout: 60000 })
    .contains('Basic Profile')
    .should('be.visible');
  cy.log('✅ Add Vendor page header is visible');

cy.get(env.vendorNameInput).should('have.value', 'Cypress Test Vendor');
cy.log('✅ Vendor name is visible: Cypress Test Vendor');

//   // Step 5: Fill out the form fields
//   const randomEmail = `cypresstest${Math.floor(Math.random() * 10000)}@gmail.com`;
  cy.get(env.vendorNameInput, { timeout: 60000 }).clear().type('Cypress Test Vendor edit');
  cy.wait(2000);
//   cy.get(env.vendorTypeDropdown).should('be.visible').select('Direct');
//   cy.get(env.vendorEmailField).clear().type(randomEmail);
//   cy.get(env.clientAddressField).clear().type('12 Baker Dr');
//   cy.get(env.vendorStateProvinceField).clear().type('GA');
//   cy.get(env.clientCityField).clear().type('Savannah');
//   cy.get(env.vendorBusinessPhoneField).clear().type('1234567890');
//   cy.get(env.vendorCountryDropdown).should('be.visible').select('71'); // United States
//   cy.get(env.vendorZipPostalCodeField).clear().type('31410');
//   cy.get(env.vendorPaymentTypeDropdown).scrollIntoView().should('be.visible').select('Check');  // Select the "Check" option
//   cy.get(env.vendorPaymentTermsDropdown).should('be.visible').select('Net 30');
//   cy.get(env.vendorCurrencyInput)
//     .should('be.visible')
//      .select('USD')
//   cy.log('✅ Selected Currency: USD');

  // Step 6: Click Save
  cy.get(env.clientSaveButton, { timeout: 60000 })
    .contains('Save')
    .scrollIntoView()
    .should('be.visible')
    .click();
  cy.log('✅ Successfully Completed Adding Client');

  //Optional: Uncomment if you want success message verification
  cy.get(env.vendorEditSuccessMessage, { timeout: 60000 }).should('be.visible');
  cy.log('✅ Verified success message');
  cy.get(env.vendorEditSuccessMessage, { timeout: 60000 }).should('not.exist');
}
