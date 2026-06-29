///<reference types="cypress" />
it('Verify that user is able to login with valid credentials', () => {
  //cy.visit('https://advertisers.lohli.com/login/')
  cy.visit('https://advertisers.lohli.com/login/', { failOnStatusCode: false })
     cy.get('#email').type('norieywealth@gmail.com')
     cy.get('.ant-btn').click()
    cy.get('.ant-btn').click()
      cy.visit('https://mail.google.com/mail/u/0/#inbox')
     //cy.get('email').type ('chinny.izundu@gmail.com')
   // cy.get('.p-0 > .form-control').type('chinenye123|{enter}')
  // cy.get('ant-btn css-apn68 ant-btn-default ant-btn-color-default ant-btn-variant-outlined sc-kLhKbu kxsbBl').click()
   
 


    
})
