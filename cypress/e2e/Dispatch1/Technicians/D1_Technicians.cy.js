//  Cypress & Environment
import 'cypress-wait-until';
import { elements } from "../../../support/Elements/elements.js";
const el = elements();
const env = Cypress.env(); 

//  Feature Support Functions
import { login } from '../../../support/Login/D1_LoginGroups';
import { d1AddTechnician } from "../../../support/Dispatch1/Technicians/D1_AddTechnicianGroups";       

//  Test block
describe('Add Technician', () => {
    it('should add a technician', () => {
    cy.viewport(1920, 1080);
    
    // Step 1: Perform login
    login(env.email, env.password);
    cy.log('✅ Successfully logged in');

    // Wait until Task Dashboard loads
    cy.get(el.taskDashboardHeader, { timeout: 60000 })
      .should("be.visible")
      .and("contain", "Task Dashboard");

    // Step 2: Add a new technician
    d1AddTechnician();
    cy.log('✅ Technician added successfully');
    });
});
