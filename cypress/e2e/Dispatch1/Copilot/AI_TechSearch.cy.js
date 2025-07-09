import '../../../support/AI_TechSearchGroups';

describe('AI_TechSearch Flow', () => {
  const ticketNumber = 'FSDP-2706-236298';
  const address = '10475 Crosspoint Blvd, Indianapolis, IN 46256, USA';

  before(() => {
    cy.loginMainPage();
  });

  it('Runs full AI_TechSearch validation', () => {
    cy.performTechSearch(ticketNumber);
    cy.verifySearchResultsUI();
    cy.analyzeAndExportResults();
    cy.filterVendorTypes();
    cy.resetAndReverifySearch(ticketNumber);
    cy.performProximitySearch(address);
  });
});
