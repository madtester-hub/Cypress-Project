// Cypress & Environment
import env from '../../../../cypress.env.json';
import '../../../support/Dispatch1/Copilot/AI_SearchGroups';

describe('End-to-End Ticket & Location Search', () => {
  before(() => {
    cy.viewport(1920, 1080);
    
    // Perform login
        cy.loginMainPage(env.email, env.password);
        cy.log('✅ Successfully logged in');
  });

  it('Search and open ticket FSDP-2706-236298', () => {
    cy.aiSearch();                                 // Open the AI Search panel
    cy.waitForPageLoad();                           // Wait for AI Search UI to fully load
    cy.enterGeneralQuery('FSDP-2706-236298');       // Input ticket ID in general query field
    cy.clickSearchButton();                         // Submit search request
    cy.waitForPageLoad();                           // Wait for search results to load
    cy.clickTicket('FSDP-2706-236298');             // Click to open the ticket from results
    cy.waitForPageLoad();                       // Wait for ticket details view to load
    cy.aiLogin2();                              // Perform secondary login if required
    cy.waitForPageLoad();                       // Confirm ticket details page is ready
    // Close window and switch back skipped due to Cypress single-tab limitation
  });

  it('Re-search and open ticket FSDP-2706-236192', () => {
    cy.clearGeneralQuery();                     // Clear previous ticket input
    cy.enterGeneralQuery('FSDP-2706-236192');   // Input second ticket ID
    cy.clickSearchButton();                     // Perform new search
    cy.waitForPageLoad();                       // Wait for new results to load
    cy.clickTicket('FSDP-2706-236192');         // Open the second ticket
    cy.waitForPageLoad();                       // Wait for ticket detail page
    cy.verifyTextVisible('Heading: FSDP-2706-236298'); // Confirm correct ticket heading is shown
    // Window closing/switching skipped due to Cypress limitations
  });

  it('Search by street address and verify client site details', () => {
    cy.searchByStreetAddress('10475 Crosspoint Blvd, Indianapolis, IN 46256, USA'); // Enter address and search
    cy.verifyTextVisible('Client Site: 10475 Crosspoint Boulevard'); // Validate client site appears in results
    cy.clickClientSite('10475 Crosspoint Boulevard'); // Click on client site link
    cy.waitForPageLoad();                        // Wait for site details to load
    cy.verifyTextVisible('Test Client (USE FOR TESTING) (Channel) BC Synced'); // Verify client sync status is visible
    // No tab switching due to Cypress limitation
  });

  it('Search for city and confirm location info appears', () => {
    cy.get('[data-testid="street-address-input"]').clear();   // Clear previous address input
    cy.get('[data-testid="street-address-input"]')
      .type('10475 Crosspoint Blvd, Indianapolis, IN 46256, USA'); // Re-enter address to trigger dropdown
    cy.waitForPageLoad();                     // Wait for address suggestions to populate
    cy.pressArrowDownEnter();                // Select address from dropdown
    cy.searchByCity('Indianapolis');         // Input city name and search
    cy.waitForPageLoad();                    // Wait for results to populate
    cy.verifyTextVisible('Searched From Location: Crosspoint Plaza One, 10475'); // Validate location context appears
  });

  it('Show map results and close the map view', () => {
    cy.clickShowMapAndClose();                      // Open results on map and then close it
    cy.verifyTextVisible('Searched From Location: Crosspoint Plaza One, 10475'); // Confirm location still shown after closing map
    cy.waitForPageLoad();                          // Ensure page is stable after map closure
  });
});
