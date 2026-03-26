// Authentication setup script for API checks.
// This file must be a flat script — no exports.
// See https://www.checklyhq.com/docs/detect/synthetic-monitoring/api-checks/set-up-and-tear-down/#setup-scripts

// Uncomment and adapt the authentication pattern below:

// const username = process.env.AUTH_USERNAME
// const password = process.env.AUTH_PASSWORD
//
// if (username && password) {
//   // Example: Basic Auth
//   const credentials = Buffer.from(`${username}:${password}`).toString('base64')
//   request.headers['Authorization'] = `Basic ${credentials}`
//
//   // Example: Bearer token via API call
//   // const axios = require('axios')
//   // const response = await axios.post('https://auth.example.com/token', {
//   //   username,
//   //   password,
//   // })
//   // request.headers['Authorization'] = `Bearer ${response.data.token}`
// }
