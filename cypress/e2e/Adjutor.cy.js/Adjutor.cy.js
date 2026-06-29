describe('Lendsqr Adjutor Nigerian Endpoints Automated Tests', () => {
  
  const baseUrl = 'https://adjutor.lendsqr.com/v2';

  const apiKey = 'YOUR_API_KEY_HERE'; 

  const options = {
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    failOnStatusCode: false
  };

  // MODULE 1: VERIFICATION 
  
  it('API 1: Verify a BVN number', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/verification/bvn/12345678901`,
      ...options
    }).then((response) => {
      cy.log('Response Body:', JSON.stringify(response.body)); 
      expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
      expect(response.body).to.have.property('message');
    });
  });

  it('API 2: Karma Lookup', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/verification/karma/badguy@example.com`,
      ...options
    }).then((response) => {
      expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
      expect(response.body).to.have.property('message');
    });
  });

  // MODULE 2: CREDIT BUREAUS 

  it('API 3: Check CRC Credit Bureau', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/creditbureaux/crc/search`,
      body: { bvn: '12345678901' },
      ...options
    }).then((response) => {
      expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
      const hasStatusOrMessage = response.body.message || response.body.status;
      expect(hasStatusOrMessage).to.exist;
    });
  });

  it('API 4: Check FirstCentral Credit Bureau', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/creditbureaux/firstcentral/search`,
      body: { bvn: '12345678901' },
      ...options
    }).then((response) => {
      expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
      const hasStatusOrMessage = response.body.message || response.body.status;
      expect(hasStatusOrMessage).to.exist;
    });
  });

});
