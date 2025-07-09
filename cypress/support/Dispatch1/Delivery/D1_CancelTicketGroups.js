//  Cypress & Environment
import env from '../../../../cypress.env.json';

export function cancelTicket() {
  cy.wait(3000);
    // Step 1: Click the Task Manager
cy.get('.tab-content-wrapper', { timeout: 10000 })
.trigger('mouseover');

cy.wait(500);

// cy.get('div.tab.ng-star-inserted mat-icon', { timeout: 10000 })
//   .contains('checklist_rtl')
//   .click({force: true});
//   cy.wait(3000);

  // cy.get('.tab > .mat-icon')
  //   // .contains('checklist_rtl')
  //   .trigger('mouseover');



// Step 2: Click the Push Pin icon
cy.get('app-sidebar-header button:nth-child(2) mat-icon:nth-child(1)', { timeout: 10000 })
  // .contains('push_pin')
  .should('be.visible')
  .click({force: true})

// Step 3: Click the Cancel Ticket button
cy.contains('span.mat-mdc-menu-item-text', 'Cancel ticket', { timeout: 10000 })
  .should('be.visible')
  .click();

//Step 4: Verfy the Cancel Ticket modal is displayed
cy.contains('span.mat-mdc-menu-item-text', 'Cancel ticket', { timeout: 10000 })
cy.get('fieldflow-dialog[title="Cancel Ticket"] div.header > div')
  .contains('Cancel Ticket')
  .should('be.visible');

//step 5: Enter the reason for cancellation
cy.get('textarea[placeholder="Enter reason for cancellation"]')
  .should('be.visible')
  .type('Cancel ticket testing');

//STep 6: Click the Cancel Ticket button  
cy.get('button.danger.ng-star-inserted')
  .contains('Cancel')
  .should('be.visible')
  .click();

// Step 7: Verify the ticket is cancelled toast message
cy.get('div[aria-label="Ticket cancellation request has been submitted successfully."]', { timeout: 10000 })
  .should('be.visible');

  // step 8: Close the toast message
cy.get('div[aria-label="Ticket cancellation request has been submitted successfully."]', { timeout: 10000 })
  .should('not.exist');

    

}