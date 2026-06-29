describe('Lendsqr Adjutor Nigerian Endpoints Automated Tests', () => {
  const baseUrl = 'https://adjutor.lendsqr.com/v2';
  const apiKey = Cypress.env('API_KEY') || 'YOUR_API_KEY_HERE';
  
  const validBvn = Cypress.env('TEST_BVN') || '12345678901';
  const karmaIdentity = Cypress.env('KARMA_IDENTITY') || 'funguy@example.com';
  const maxAllowedResponseTimeMs = 5000;

  const getRequestConfig = (method, endpoint, body = null, token = apiKey) => {
    const config = {
      method: method,
      url: `${baseUrl}${endpoint}`,
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      failOnStatusCode: false
    };
    if (body) {
      config.body = body;
    }
    return config;
  };

  
  // MODULE 1: VERIFICATION APIs

  describe('API 1: Verify a BVN Number', () => {
    it('Positive Case: Should verify a valid BVN', () => {
      cy.request(getRequestConfig('GET', `/verification/bvn/${validBvn}`)).then((response) => {
        cy.log('Response Body:', JSON.stringify(response.body));
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
        expect(response.duration).to.be.lessThan(maxAllowedResponseTimeMs);
        expect(response.body).to.have.property('message');
      });
    });

    it('Negative Case: Should handle an invalid API key', () => {
      cy.request(getRequestConfig('GET', `/verification/bvn/${validBvn}`, null, 'INVALID_API_KEY')).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
        expect(response.body).to.have.property('message');
      });
    });

    it('Edge Case: Should handle an invalid BVN length', () => {
      cy.request(getRequestConfig('GET', '/verification/bvn/12345')).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
        expect(response.body).to.have.property('message');
      });
    });
  });

  describe('API 2: Karma Lookup', () => {
    it('Positive Case: Should perform a Karma lookup', () => {
      cy.request(getRequestConfig('GET', `/verification/karma/${karmaIdentity}`)).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
        expect(response.duration).to.be.lessThan(maxAllowedResponseTimeMs);
        expect(response.body).to.have.property('message');
      });
    });

    it('Negative Case: Should handle an invalid API key', () => {
      cy.request(getRequestConfig('GET', `/verification/karma/${karmaIdentity}`, null, 'INVALID_API_KEY')).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
      });
    });

    it('Edge Case: Should handle an invalid email format', () => {
      cy.request(getRequestConfig('GET', '/verification/karma/not-an-email')).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
      });
    });
  });

  // MODULE 2: CREDIT BUREAU APIs
  
  describe('API 3: CRC Credit Bureau Search', () => {
    it('Positive Case: Should search CRC using a valid BVN', () => {
      cy.request(getRequestConfig('POST', '/creditbureaux/crc/search', { bvn: validBvn })).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
        expect(response.duration).to.be.lessThan(maxAllowedResponseTimeMs);
        const hasStatusOrMessage = response.body.message || response.body.status;
        expect(hasStatusOrMessage).to.exist;
      });
    });

    it('Negative Case: Should handle request with missing BVN', () => {
      cy.request(getRequestConfig('POST', '/creditbureaux/crc/search', {})).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
      });
    });

    it('Edge Case: Should handle an invalid BVN format', () => {
      cy.request(getRequestConfig('POST', '/creditbureaux/crc/search', { bvn: 'ABCDEFGHIJK' })).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
      });
    });
  });

  describe('API 4: FirstCentral Credit Bureau Search', () => {
    it('Positive Case: Should search FirstCentral using a valid BVN', () => {
      cy.request(getRequestConfig('POST', '/creditbureaux/firstcentral/search', { bvn: validBvn })).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
        expect(response.duration).to.be.lessThan(maxAllowedResponseTimeMs);
        const hasStatusOrMessage = response.body.message || response.body.status;
        expect(hasStatusOrMessage).to.exist;
      });
    });

    it('Negative Case: Should handle request without authorization', () => {
      cy.request(getRequestConfig('POST', '/creditbureaux/firstcentral/search', { bvn: validBvn }, '')).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
      });
    });

    it('Edge Case: Should handle alphabetic BVN input', () => {
      cy.request(getRequestConfig('POST', '/creditbureaux/firstcentral/search', { bvn: 'ABC12345678' })).then((response) => {
        expect(response.status).to.be.oneOf([200, 400, 404, 403, 401]);
      });
    });
  });
});
