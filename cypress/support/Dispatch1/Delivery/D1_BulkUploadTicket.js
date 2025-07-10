//  Cypress & Environment
import { navigate_contract } from '../../../support/Dispatch1/Delivery/D1_ContractGroups';
import dayjs from 'dayjs';
import 'cypress-file-upload';

const env = Cypress.env();

export function bulkupload_ticket() {
  cy.wait(5000); // Step 1: Optional initial wait

  // Step 2: Navigate to contract
  navigate_contract();
  cy.log('✅ Navigated to contract');

  // Step 3: Click on Uploads tab
  cy.get(env.uploadsTabButton, { timeout: 60000 })
    .should('be.visible')
    .click();
  cy.log('✅ Clicked on Uploads tab');

  // Step 4: Confirm Ticket Uploads section loaded
  cy.get(env.ticketsHeader, { timeout: 60000 })
    .should('contain', 'Ticket Uploads')
    .and('be.visible');
  cy.log('✅ Confirmed Tickets tab is fully loaded');

  // Step 5: Click Bulk Upload button
  cy.get(env.bulkUploadButton, { timeout: 10000 })
    .should('be.visible')
    .click();
  cy.log('✅ Clicked on Bulk Upload button');

  // Step 6: Confirm modal is visible
  cy.get('[role="dialog"]', { timeout: 10000 })
    .should('exist')
    .and('be.visible');
  cy.log('✅ Modal popup is visible and ready');

  // Step 7: Confirm Bulk Ticket Upload header
  cy.get(env.bulkTicketHeader, { timeout: 10000 })
    .should('contain', 'Bulk Ticket Upload')
    .and('be.visible');
  cy.log('✅ Bulk Upload modal appeared');

  // Step 8: Enter upload title
  cy.get(env.bulkUploadName, { timeout: 10000 })
    .should('be.visible')
    .type('Cypress Test Ticket Bulk Upload');
  cy.log('✅ Entered bulk upload title');

  // Step 9: Attach the file
  // cy.get(env.deliverableFileInput, { timeout: 10000 })
  //   .should('be.visible')
  //   .attachFile('TicketUpload.xlsx', { force: true });
  // cy.log('✅ File TicketUpload.xlsx attached successfully');
    // Step 9: Attach the file
  cy.get(env.deliverableFileInput, { timeout: 10000 })
    .should('be.visible')
    .click({ force: true }) // Click first (even if hidden)
    .attachFile('TicketUpload.xlsx');
  cy.log('✅ File TicketUpload.xlsx attached successfully');


  cy.wait(5000); // Step 10: Wait for file processing

  // Step 11: Intercept the POST /api/status request
  cy.intercept('POST', '**/api/status').as('uploadStatus');

  // Step 12: Click Upload File button
  cy.get(env.uploadFileButton, { timeout: 10000 })
    .should('be.visible')
    .and('not.be.disabled')
    .click({ force: true });
  cy.log('✅ Clicked on Upload File button');

  // Step 13: Wait for upload status confirmation
  cy.wait('@uploadStatus').then((interception) => {
    expect(interception.response.statusCode).to.eq(200);
    cy.log('✅ POST /api/status responded with 200');
  });

  // Step 14: Confirm modal closed
  cy.get('[role="dialog"]', { timeout: 15000 }).should('not.exist');
  cy.log('✅ Modal popup closed');

  // Step 15: Confirm page has fully loaded
  cy.document().its('readyState').should('eq', 'complete');
  cy.log('✅ Page reloaded after modal closure');

  // Step 16: Confirm success row is visible
  cy.get('tbody tr:first-child td:nth-child(6)', { timeout: 10000 })
    .should('be.visible');
  cy.log('✅ Success message row appeared');

  // Step 17: Hover on D1 logo
  cy.get(env.d1Logo).trigger('mouseover');
  cy.log('✅ Hovered on D1 Logo');

  // Step 18: Confirm status is Successful
  cy.get('tbody tr:first-child td:nth-child(6)', { timeout: 10000 })
    .should('contain.text', 'Successful');
  cy.log('✅ Status shows as Successful');

  // Step 19: Confirm timestamp matches current date
  const now = new Date();
  const formattedDate = dayjs().format('M/D/YY, h:mm A');

  cy.get('tbody tr:first-child td:nth-child(5)')
    .invoke('text')
    .then((text) => {
      expect(text.trim()).to.equal(formattedDate);
      cy.log(`✅ Upload Date: ${formattedDate}`);
    });
}
