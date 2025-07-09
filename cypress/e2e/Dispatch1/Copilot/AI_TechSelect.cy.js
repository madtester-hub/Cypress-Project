import '../../../support/AI_TechSelectGroups';

describe('AI_TechSelect Flow', () => {
  before(() => {
    cy.loginMainPage(); // Step 0: Login and load dashboard
  });

  it('Executes TechSelect.AI ticket workflow', () => {
    cy.clickTechSelectAI(); // Step 1: Click on TechSelect.AI menu
    cy.searchTicketNumber('FSDP-2706-236298'); // Steps 2–3: Enter ticket number and search
    cy.wait(1000); // Step 4: Wait for page to load

    cy.clickViewCompetenciesTwice(); // Steps 5–7: Open competencies view twice
    cy.wait(1000); // Step 8: Wait for UI to stabilize

    cy.checkTechnician('TEST TECHNICIAN'); // Step 10: Select technician checkbox
    cy.wait(1000); // Step 11: Wait for checkbox interaction to apply

    cy.sendEmailToVendors(); // Step 12: Attempt to send email
    cy.wait(1000); // Step 13: Wait for validation

    cy.contains('Please enter a valid rate.').should('be.visible'); // Step 14: Validation appears
    cy.handleRateError(); // Steps 15–16: Click on error and close dialog
    cy.wait(1000); // Step 17: Wait for dialog close

    cy.enterRateDetails(10, 2); // Steps 18–21: Enter rate and hours
    cy.sendEmailToVendors(); // Step 22: Retry sending email

    cy.confirmSendEmail(true); // Steps 23–24: Confirm dialog, click Cancel
    cy.wait(1000); // Step 25: Wait after cancellation

    cy.sendEmailToVendors(); // Step 26: Trigger email again
    cy.confirmSendEmail(false); // Steps 27–28: Confirm and click Send

    cy.verifySuccessMessage('Emails sent successfully.'); // Steps 29–31: Success message and close
  });
});
