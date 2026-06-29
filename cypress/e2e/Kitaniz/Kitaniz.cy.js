///<reference types="cypress" />
it('Verify that user is able to open url', () => {
    cy.visit('https://www.kitaniz.com')
})

it.only('Verify that user is able to open the new vehicle registration page', () => {
    cy.visit('https://www.kitaniz.com')
    cy.get('.register-container > .left-container > .primary-button').click()
    cy.get('https://www.kitaniz.com/registration-service/f54c1ffc-787d-44fa-98b4-49af0528d738')
})

it.only('Verify that user is able to open the new vehicle registration page', () => {
    cy.visit('https://www.kitaniz.com')
    cy.get('.register-container > .left-container > .primary-button').click()
    cy.get('https://www.kitaniz.com/registration-service/f54c1ffc-787d-44fa-98b4-49af0528d738')
})
