describe('Search Bar Test', () => {
  it('Click on the field bar and search for particular jacket', () => {

  cy.visit('https://sauce-demo.myshopify.com/');
  cy.contains('Search').click();
  cy.get('input[name="q"]').should('be.visible').type('Noir{enter}');
  cy.url().should('include', '/search');
  cy.contains('Noir').should('be.visible');
  });
});