const onLoginPage = () => {
cy.get('input[name="customer[email]"]').should('be.visible').type('dinoskamo12@gmail.com')
cy.get('input[name="customer[password]"]').should('be.visible').type('test1234')
};