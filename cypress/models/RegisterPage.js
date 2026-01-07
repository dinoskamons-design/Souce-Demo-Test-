const onRegisterPage = () => {
cy.get('input[name="customer[first_name]"]').type('Dino')
cy.get('input[name="customer[last_name]"]').type('Skamo')
cy.get('input[name="customer[email]"]').type('dinoskamo12@gmail.com')
cy.get('input[name="customer[password]"]').type('test1234')
};