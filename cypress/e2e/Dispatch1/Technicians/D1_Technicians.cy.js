//  Cypress & Environment
import 'cypress-wait-until';
const env = Cypress.env(); 

//  Feature Support Functions
import { login } from '../../../support/Login/D1_LoginGroups';
import { d1_addtechnician } from "../../../support/Dispatch1/Technicians/D1_AddTechnicianGroups";       

//  Test block
describe('Add Technician', () => {
    it('should add a technician', () => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(Cypress.env('email'), Cypress.env('password'));
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(Cypress.env('taskDashboardHeader'), { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

    // Step 2: Add a new technician
    d1_addtechnician();
    cy.log('✅ Technician added successfully');
    });
});
