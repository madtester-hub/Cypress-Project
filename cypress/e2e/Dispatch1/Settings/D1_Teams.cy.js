//  Cypress & Environment
import 'cypress-wait-until';
const env = Cypress.env(); 

//  Feature Support Functions
import { login } from '../../../support/Login/D1_LoginGroups';
import { add_team } from '../../../support/Settings/Teams/D1_AddTeamGroup';
import { edit_team } from '../../../support/Settings/Teams/D1_EditTeamGroup';
import { delete_team } from '../../../support/Settings/Teams/D1_DeleteTeamGroup';

//  Test block
describe('Add Team', () => {
    it('should add a new Team', () => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(Cypress.env('email'), Cypress.env('password'));
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(Cypress.env('taskDashboardHeader'), { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

      //Clean up any existing teams
        delete_team();
        cy.log('✅ Clean up existing Teams');

        // Step 2: Add a new team
        add_team();
        cy.log('✅ Team added successfully');

        // Step 3: edit the team
        edit_team();
        cy.log('✅ Team edited successfully');

        // Step 4: Delete the team
        delete_team();
        cy.log('✅ Team deleted successfully');
    });
});