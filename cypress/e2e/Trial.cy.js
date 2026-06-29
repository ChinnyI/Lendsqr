/// <reference types="cypress" />


it('google test',function() {
    
    cy.visit('https://google.com')
   cy.get('#APjFqb').type('automation step by step{enter}')
   cy.get('[style="width: 304px; height: 78px;"] > div > iframe').click()
})