// ===============================
// 📁 IMPORTS
// ===============================
import { login } from '../../../support/Login/D1_LoginGroups';
import { navigateToDispatchSOWContract } from '../../../support/Dispatch1/Delivery/D1_Contract_Ticket_POGroups';
import { addTicket } from '../../../support/Dispatch1/Delivery/D1_Contract_Ticket_POGroups';
import { editTicket } from '../../../support/Dispatch1/Delivery/D1_Contract_Ticket_POGroups';
import 'cypress-wait-until';  
const env = Cypress.env(); 

// ===============================
// 🧪 TEST SUITE
// ===============================
describe('Contract_Ticket_PO Flow', () => {

  // ===============================
  // 🔐 BEFORE HOOK: LOGIN SETUP
  // ===============================
  before(() => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(Cypress.env('email'), Cypress.env('password'));
    cy.log('✅ Successfully logged in');


      // Wait until Task Dashboard loads
    cy.get(Cypress.env('taskDashboardHeader'), { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

        });

  // ===============================
  // 🔄 MAIN TEST FLOW
  // ===============================
  it('Performs Client PO and Ticket flow within Dispatch SOW Contract', () => {

    // Navigate to contract
    cy.log('🔍 Navigating to Dispatch SOW Contract');
    cy.navigateToDispatchSOWContract();

    // UI setup
    cy.log('🎯 Hovering on D1 Logo and waiting for page load');
    cy.hoverD1Logo();
    cy.waitForPageLoad();
    cy.waitForSeconds(3);

    // Delete existing PO
    cy.log('🧹 Deleting existing Client PO Number');
    cy.deleteClientPONumber();

    // Add + Edit Ticket
    cy.log('📄 Navigating back to contract and adding ticket');
    cy.navigateToDispatchSOWContract();
    cy.addTicket();

    cy.log('✏️ Editing the created ticket');
    cy.editTicket();

    cy.log('🚫 Disabling Client PO Number');
    cy.disableClientPONumber();

    // Wait after changes
    cy.log('⏳ Waiting for UI update');
    cy.waitForPageLoad();

    // Refresh UI
    cy.log('📎 Hovering logo, clicking breadcrumb, refreshing page');
    cy.hoverD1Logo();
    cy.clickContractBreadcrumb();
    cy.refreshAndWait();

    // Add PO
    cy.log('➕ Adding new Client PO Number');
    cy.addClientPONumber();
    cy.waitForPageLoad();

    // Re-edit ticket
    cy.log('♻️ Editing ticket again to verify PO is reflected');
    cy.editTicket();
    cy.waitForPageLoad();

    // Enable PO
    
    cy.enableClientPONumber();

    //Optional cleanup
    cy.deleteStagedTicket();
  });
});
