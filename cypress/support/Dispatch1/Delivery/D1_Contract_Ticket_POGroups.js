// ===============================
// 📁 IMPORTS
// ===============================
import { add_ticket } from '../../../support/Dispatch1/Delivery/D1_AddTicketGroups';
import { edit_ticket } from '../../../support/Dispatch1/Delivery/D1_EditTicketGroups';
import { navigate_contract } from '../../../support/Dispatch1/Delivery/D1_ContractGroups';

const env = Cypress.env(); 

// ===============================
// 🔐 AUTHENTICATION COMMAND
// ===============================
Cypress.Commands.add('loginToD1MainPage', () => {
  cy.visit('https://core.dispatch1.com/');
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.get('.btn').click();

  cy.origin('https://dispatchone.b2clogin.com', { args: { email, password } }, ({ email, password }) => {
    cy.get('input[placeholder="Email Address"]').should('be.visible').type(email);
    cy.get('input[placeholder="Password"]').should('be.visible').type(password, { log: false });
    cy.get('button[type="submit"]').should('be.visible').click();
    cy.wait(5000);
  });

  cy.wait(5000);
  cy.url().should('include', 'core.dispatch1.com');
});

// ===============================
// 📦 NAVIGATION COMMANDS
// ===============================
Cypress.Commands.add('navigateToDispatchSOWContract', () => {
  navigate_contract();
  cy.log('✅ Navigated to Dispatch SOW Contract');
});

Cypress.Commands.add('clickContractBreadcrumb', () => {
  cy.contains('a', 'FSDP-24-2706').click();
});

// ===============================
// 🛠 UTILITY COMMANDS
// ===============================
Cypress.Commands.add('hoverD1Logo', () => {
  cy.get('img[alt="D1 Logo"]').trigger('mouseover');
});

Cypress.Commands.add('waitForPageLoad', () => {
  cy.document().its('readyState').should('eq', 'complete');
});

Cypress.Commands.add('waitForSeconds', (seconds) => {
  cy.wait(seconds * 1000);
});

Cypress.Commands.add('refreshAndWait', () => {
  cy.reload();
  cy.get('.circle-loading', { timeout: 10000 }).should('not.exist');
  cy.waitForPageLoad();
});

// ===============================
// 🎫 TICKET ACTIONS
// ===============================
Cypress.Commands.add('addTicket', () => {
  add_ticket();
  cy.log('Adding Ticket');
});

Cypress.Commands.add('editTicket', () => {
  edit_ticket();
  cy.log('Editing Ticket');
});

  // ===============================
  // 🚨 DELETE TICKET ACTIONS
  // ===============================
Cypress.Commands.add('deleteStagedTicket', () => {
  cy.log('Deleting Staged Ticket');
    // Step 1: Click on the Tickets tab and wait for it to be visible
  cy.get(':nth-child(7) > .ng-star-inserted', { timeout: 60000 })
    .should('be.visible')
    .click();

  // Step 2: Ensure the Tickets tab is fully loaded
  cy.get(env.ticketsHeader, { timeout: 60000 })
    .should('contain', 'Tickets');

// Click Delete icon
 cy.get('tbody tr:nth-child(1) td:nth-child(14) fieldflow-icon-button button', { timeout: 60000 })
  .should('be.visible')
  .click();

// Step 3: Enter Reason for deletion
  cy.get('input[formcontrolname="title"]')
  .should('be.visible')
  .clear()
  .type('Test');
  cy.get('textarea[formcontrolname="description"]')
  .should('be.visible')
  .clear()
  .type('Test');

//Confirm deletion
  cy.contains('button.danger', 'Delete')
  .should('be.visible')
  .click();

});

// ===============================
// 📝 CLIENT PO NUMBER ACTIONS
// ===============================
Cypress.Commands.add('addClientPONumber', () => {
  cy.get('.primary.ng-star-inserted').click(); // Click Edit Contract
  cy.get('fieldflow-dialog.ng-untouched').should('be.visible');
  cy.get('fieldflow-dialog[title="Edit Contract"] div[class="header"]')
    .should('be.visible')
    .contains('Edit Contract');
  cy.get('[formcontrolname="clientPoNumber"]').clear().type('PO-FSDP-2706');
  cy.contains('button', 'Save').click();
  cy.get('div[aria-label="Contract updated successfully"]', { timeout: 10000 }).should('be.visible');
  cy.get('fieldflow-dialog.ng-untouched').should('not.exist');
});

Cypress.Commands.add('deleteClientPONumber', () => {
  cy.log('Deleting Client PO Number');
  cy.get('.primary.ng-star-inserted').click();
  {
    cy.get('fieldflow-dialog.ng-untouched').should('be.visible');
    cy.get('fieldflow-dialog[title="Edit Contract"] div[class="header"]')
      .should('be.visible')
      .contains('Edit Contract');
    cy.get('[formcontrolname="clientPoNumber"]').clear();
    cy.contains('button', 'Save').click();
    cy.get('div[aria-label="Contract updated successfully"]', { timeout: 10000 }).should('be.visible');
    cy.get('fieldflow-dialog.ng-untouched').should('not.exist');
  }
});

Cypress.Commands.add('enableClientPONumber', () => {
  cy.log('Enabling Client PO Number');
  cy.contains('button', 'Summary').click();
  cy.get('form.ng-untouched.ng-pristine.ng-valid h1', { timeout: 10000 })
    .should('be.visible')
    .and('contain.text', 'Ticket Summary');
  cy.get('#clientPoNumber')
    .should('be.visible')
    .and('have.attr', 'placeholder', 'PO-FSDP-2706');
});

Cypress.Commands.add('disableClientPONumber', () => {
  cy.log('Disabling Client PO Number');
  cy.contains('button', 'Summary').click();
  cy.get('form.ng-untouched.ng-pristine.ng-valid h1', { timeout: 10000 })
    .should('be.visible')
    .and('contain.text', 'Ticket Summary');
  cy.get('#clientPoNumber')
    .should('be.visible')
    .and('have.value', '');
});
