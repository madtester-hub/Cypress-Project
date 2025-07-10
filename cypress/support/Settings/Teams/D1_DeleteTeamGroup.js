//  Cypress & Environment
const env = Cypress.env(); 

export function delete_team() {
  // Step 1: Visit Team Management page
  cy.visit(env.Teams.TeamManagementPage);
  cy.wait(5000);
  cy.get('.custom-card > .title', { timeout: 60000 })
    .should('be.visible')
    .and('contain', 'Team Management');
  cy.log('✅ Successfully navigated to Team Management page');

  // Step 2: Search Team
  // const savedName = Cypress.env('savedTeamName');
  // cy.get(env.Teams.SearchTeamInput).type(savedName);
  // cy.log(`✅ Searched for team: ${savedName}`);

    // const savedName = Cypress.env('savedTeamName');
  cy.get(env.Teams.SearchTeamInput).type('Cypress Test Team');
  cy.log(`✅ Searched for team: Cypress Test Team`);
  cy.wait(3000);

  // Step 3: Conditionally proceed if team exists
  cy.get('body').then($body => {
    if ($body.find(env.Teams.TeamTitleCell).filter((i, el) => el.innerText.includes('Cypress Test Team')).length > 0) {
      cy.log('✅ Team found. Proceeding with deletion');

      // Step 4: Click delete icon
      cy.get(env.Teams.DeleteIcon, { timeout: 10000 }).click();
      cy.log('✅ Successfully clicked on the Delete icon');

      // Step 5: Confirm delete
      cy.get(env.Teams.DeleteButton).click();
      cy.log('✅ Clicked the Delete button');

      // Step 6: Verify toast
      cy.get(env.vendorRates.ToastMessageContainer, { timeout: 10000 })
        .should('be.visible')
        .and('contain', 'Deleted Successfully');
      cy.log('✅ Toast message: Deleted Successfully');

      cy.get(env.vendorRates.ToastMessageContainer, { timeout: 10000 })
        .should('not.exist');
      cy.log('✅ Toast message disappeared');

      // Step 7: Reload and verify it's gone
      cy.visit(env.Teams.TeamManagementPage);
      cy.get('.custom-card > .title', { timeout: 20000 })
        .should('be.visible')
        .and('contain', 'Team Management');
      cy.log('✅ Successfully navigated to Team Management page');

      cy.get(env.Teams.SearchTeamInput).type('Cypress Test Team');
      cy.log(`✅ Re-searched for team: Cypress Test Team`);

      cy.get('.nodata').should('be.visible');
      cy.log('✅ No data message is visible (team deleted)');
    } else {
      cy.log('❌ Team not found. Skipping deletion.');
    }
  });
}
