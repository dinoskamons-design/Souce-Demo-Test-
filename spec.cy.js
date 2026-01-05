describe('Valid user registration', () => {
  it('it should visit sauce demo website', () => {
    cy.visit('https://sauce-demo.myshopify.com/')
    cy.get('[id="customer_register_link"]').contains("Sign up").click()
    cy.get('input[name="customer[first_name]"]').type('Dino')
    cy.get('input[name="customer[last_name]"]').type('Skamo')
    cy.get('input[name="customer[email]"]').type('dinoskamo12@gmail.com')
    cy.get('input[name="customer[password]"]').type('test1234')
    cy.get('input[value="Create"]').click()
})
});

describe('Login test - Sauce Demo Shopify', () => {

  it('User should log in with valid credentials', () => {

    cy.visit('https://sauce-demo.myshopify.com/account/login')
    cy.get('input[name="customer[email]"]').should('be.visible').type('dinoskamo12@gmail.com')
    cy.get('input[name="customer[password]"]').should('be.visible').type('test1234')
    cy.get('input[type="submit"][value="Sign In"]').should('be.visible').click()
    cy.url().should('include', '/account')
  })

})

describe('Add Grey Jacket to Cart', () => {

  it('Clicks product and adds to cart', () => {

  cy.visit('https://sauce-demo.myshopify.com/')
  cy.get('a[href="/collections/frontpage/products/grey-jacket"]').click()
  cy.url().should('include', '/products/grey-jacket')
  cy.get('input[type="submit"][value="Add to Cart"]').click()
 })
})


describe(' About Us button', () => {
  
  it('About Us', () => {
    
    cy.visit('https://sauce-demo.myshopify.com/');
    cy.contains('About Us').should('be.visible');
    cy.contains('About Us').click();
    cy.url().should('include', '/pages/about-us');
    cy.get('h1').should('contain.text', 'About Us');
  });
});


describe('Search Bar Test', () => {
  it('Click on the field bar and search for particular jacket', () => {

  cy.visit('https://sauce-demo.myshopify.com/');
  cy.contains('Search').click();
  cy.get('input[name="q"]').should('be.visible').type('Noir{enter}');
  cy.url().should('include', '/search');
  cy.contains('Noir').should('be.visible');
  });
});

















