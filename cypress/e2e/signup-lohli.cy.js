///<reference types="cypress" />

it.only('Verify that user is able to sign up with a valid email address', () => {
    cy.visit('https://lohli-advertisers-frontend-dashboard.vercel.app/auth/signup')
        cy.get('.border-grey-alpha-50').type('demaf39372@fixwap.com')
        cy.get('.peer').click()
        cy.get('form').submit()
})

it('Verify that user is unable to sign up with a invalid email address', () => {
    cy.visit('https://lohli-advertisers-frontend-dashboard.vercel.app/auth/signup')
        cy.get('.border-grey-alpha-50').type('cijer63246@')
        cy.get('.peer').click()
        cy.get('form').submit()
})

it('Verify that user is unable to sign up with an empty email address', () => {
    cy.visit('https://lohli-advertisers-frontend-dashboard.vercel.app/auth/signup')
        cy.get('.border-grey-alpha-50').type('')
        cy.get('.peer').click()
        cy.get('form').submit()
})
// norieywealth@gmail.com
//it.only('Verify that user is able to sign up with Google Auth successfully', () => {
    //cy.visit('https://lohli-advertisers-frontend-dashboard.vercel.app/auth/signup')
       //cy.contains('Continue with Google').click();
        //cy.get('.peer').click()
        //cy.get('.w-full.flex-col > .inline-flex').click()
        //cy.origin('https://accounts.google.com', { args: { email: 'your-test-email@gmail.com', pass: 'your-password' } }, ({ email, pass }) => {})
        //cy.get('input[type="email"]').type(email, { log: false })
       //cy.get('#identifierNext').click()
        //cy.get('input[type="password"]', { timeout: 10000 }).type(pass, { log: false })
        //cy.get('#passwordNext').click()
        //cy.get('form').submit()
//})

it('Verify that user is unable to sign up with an empty email address', () => {
    cy.visit('https://lohli-advertisers-frontend-dashboard.vercel.app/auth/signup')
        cy.get('.border-grey-alpha-50').type('')
        cy.get('.peer').click()
        cy.get('form').submit()
})