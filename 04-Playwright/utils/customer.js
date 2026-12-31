const { randomUUID } = require('crypto');

/** Made-up customer details with a username that is unique on every call. */
function buildCustomer() {
  return {
    firstName: 'Test',
    lastName: 'Customer',
    address: '1 Test Street',
    city: 'Testville',
    state: 'CA',
    zipCode: '90001',
    phone: '555-0100',
    ssn: '000-00-0000',
    username: `qa_${randomUUID().replaceAll('-', '').slice(0, 16)}`,
    password: 'Passw0rd!',
  };
}

module.exports = { buildCustomer };
