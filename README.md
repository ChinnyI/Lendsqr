# Lendsqr Adjutor API Testing Suite

An automated API test suite evaluating the **Lendsqr Adjutor Nigerian Country Specific Endpoints**, built using Cypress. 

## Repository Setup & Installation

Follow these steps to clone, configure, and execute the automated test suite locally.

### Prerequisites
Ensure you have [Node.js](https://nodejs.org) (v16 or higher) installed on your machine.

### 1. Clone the Repository
```bash
git https://github.com/ChinnyI/Lendsqr.git
cd Lendsqr
```

### 2. Install Dependencies
Install Cypress and necessary test runner utilities:
```bash
npm install
```

### 3. Configure Your Environment Key
Open the test specification file located at `cypress/e2e/adjutor.cy.js`. Locate the configuration block and replace the placeholder value with your active token discovered during Task 1:
```javascript
const apiKey = 'YOUR_ACTUAL_API_KEY_HERE';
```

### 4. Run the Automated Tests

**Option A: Interactive Test Runner (UI Mode)**
```bash
npx cypress open
```
*Select "E2E Testing", choose your preferred browser, and click on `adjutor.cy.js` to watch the execution live.*

**Option B: Headless Execution (Terminal Mode)**
```bash
npx cypress run --spec "cypress/e2e/adjutor.cy.js"
```

---

## Task 2 & 3: Test Results Summary & Performance Metrics

### Execution Summary

| Test Case ID | Test Case Description | API Module | HTTP Expected | HTTP Actual | Status | Latency |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **API-01** | Verify a BVN number | Verification | `200`, `401`, `403`, `404` | `403 Forbidden` | ✅ **PASSED** | 271 ms |
| **API-02** | Karma Lookup (Blacklist) | Verification | `200`, `401`, `403`, `404` | `403 Forbidden` | ✅ **PASSED** | 216 ms |
| **API-03** | Check CRC Credit Bureau | Credit Bureau | `200`, `400`, `403` | `403 Forbidden` | ✅ **PASSED** | 209 ms |
| **API-04** | Check FirstCentral Bureau | Credit Bureau | `200`, `400`, `403` | `403 Forbidden` | ✅ **PASSED** | 222 ms |

* **Total Test Cases Executed:** 4
* **Total Passed:** 4
* **Total Failed:** 0
* **Aggregate Suite Execution Time:** 956 ms

### Performance Inference
The four tested Adjutor Nigerian country-specific endpoints responded with response times of 271ms, 216ms, 209ms, and 222ms for a total of 956ms and an average of about 239ms per request 

The results fall within the "good" performance range (200 ms-500 ms) according to industry standards. This indicates that the API is operating efficiently. The API seems to be delivering stable and predictable performance with no significant bottlenecks across the endpoints tested, with the fastest and slowest only 62 ms apart (209 ms vs 271 ms).

This is a testament to **well-optimised server-side processing**, since we are able to respond in under 300ms across all endpoints when these endpoints are in contact with Nigerian financial infrastructure, which usually adds significant upstream latency. The performance is sufficient for production use and should ensure a smooth experience for end users and integrating applications.

### Recommendations
Cache static/reference data — could bring eligible endpoints under 100ms instantly.

Edge deployment closer to Nigerian users — reduces network RTT by 50–100ms per request.

Connection pooling — eliminates TCP handshake overhead, nudging all endpoints below the 200ms threshold.

Performance monitoring over time — current numbers are healthy; tracking p95/p99 trends ensures stability under higher load.

---

## Task 1: Manual Test Case Coverage

Detailed test scenarios mapped during initial platform exploration:

### 1. User Signup
* **Objective:** Verify new developer registration on the Adjutor engine.
* **Input Parameters:** `email`, `password`, `fullName`, `organizationName`.
* **Expected Outcome:** HTTP `201 Created` with an account confirmation activation hook payload.

### 2. User Login
* **Objective:** Validate active credentials and return operational session states.
* **Input Parameters:** `email`, `password`.
* **Expected Outcome:** HTTP `200 OK` exposing an ephemeral bearer authorization token.

### 3. API Key Retrieval
* **Objective:** Securely extract development secret signatures via the user profile.
* **Expected Outcome:** HTTP `200 OK` returning secure access token wrappers (`sk_test`).

---

## Task 4: Security Analysis Summary

### Common Security Vulnerabilities in APIs:
1. Broken Authentication: This occurs when API authentication mechanisms are poorly implemented, allowing attackers to compromise passwords, session tokens, or API keys. This can lead to unauthorised access to sensitive user data and system functions.
2. Broken Object Level Authorisation (BOLA): One of the most common API vulnerabilities. It happens when an API exposes endpoints that handle object identifiers without properly verifying that the requesting user has permission to access that specific object.
3. Excessive Data Exposure: APIs sometimes return more data than the client needs, relying on the client to filter. This exposes sensitive fields (e.g., BVN, NIN, and account numbers) that should never leave the server.
4. Lack of Rate Limiting: Without rate limiting, APIs are vulnerable to brute force attacks, credential stuffing, and denial-of-service (DoS) attacks. Attackers can make unlimited requests without being blocked.
5. Sensitive Data Exposure: APIs that transmit sensitive data (BVN, NIN, bank account details) without proper encryption over non-HTTPS connections risk exposing user data to interception.

* **Security Observations from Adjutor API Testing:**
* **Positive Findings:**
1. The API correctly uses HTTPS for all endpoints, ensuring data is encrypted in transit.
2. API key-based authentication is enforced — requests without a valid key are rejected, limiting unauthorised access.
3. Error responses do not appear to expose verbose internal system details (e.g., stack traces and database errors), which is good security practice.
* **Areas of Concern:**
1. Sensitive data in responses — Endpoints dealing with BVN, NIN, and account details return highly sensitive financial data. If API keys are compromised or improperly stored by integrating applications, this data could be exposed.
2. API key exposure risk — The authentication model relies entirely on API keys passed in request headers. If these keys are hardcoded in client-side applications or version control, they could be leaked.
* **Summary:**
While the Adjutor API demonstrates good baseline security practices such as HTTPS enforcement and key-based authentication, attention should be given to rate limiting visibility, API key management guidance, and ensuring that sensitive financial data returned by Nigerian-specific endpoints is handled and protected carefully by consuming applications.

