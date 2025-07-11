// Cypress & Environment
import 'cypress-wait-until';
import 'cypress-real-events/support';

const env = Cypress.env();

export function taskManagerPin() {
  cy.wait(3000);

  // Step 1: Hover to reveal Task Manager sidebar
  cy.get(env.taskManager.SidebarHoverTab, { timeout: 60000 }).realHover();

  // Step 2: Click the Push Pin icon to pin the sidebar
  cy.get(env.taskManager.PinButton, { timeout: 10000 }).click();

  cy.wait(3000);
}
