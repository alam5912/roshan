Docs
WhatsApp Cloud API
Webhooks
Test webhook app
WhatsApp Cloud API
Overview
Get Started
Messaging
Templates
Webhooks
Test webhook app
Payload Examples
Calling
Groups
Block Users
Phone Numbers
Sell Products & Services
Payments API - India
Payments API - Brazil
API Reference
Webhooks reference
Support
WhatsApp Business Platform

Using a test webhook app
If you aren't ready to build your production webhook app yet, you can deploy a test webhook app on Render.com that dumps webhook contents to the app console, which you can view in Render's app dashboard.

Only use this app for testing purposes.

Requirements
A Render account.
A Github account.
Step 1: Create a Github repository
Sign into your Github account and create a new repo (public or private) with a name of your choice. Within the repo, create an app.js file and paste this code into it:

// Import Express.js
const express = require('express');

// Create an Express app
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Set port and verify_token
const port = process.env.PORT || 3000;
const verifyToken = process.env.VERIFY_TOKEN;

// Route for GET requests
app.get('/', (req, res) => {
  const { 'hub.mode': mode, 'hub.challenge': challenge, 'hub.verify_token': token } = req.query;

  if (mode === 'subscribe' && token === verifyToken) {
    console.log('WEBHOOK VERIFIED');
    res.status(200).send(challenge);
  } else {
    res.status(403).end();
  }
});

// Route for POST requests
app.post('/', (req, res) => {
  const timestamp = new Date().toISOString().replace('T', ' ').slice(0, 19);
  console.log(`\n\nWebhook received ${timestamp}\n`);
  console.log(JSON.stringify(req.body, null, 2));
  res.status(200).end();
});

// Start the server
app.listen(port, () => {
  console.log(`\nListening on port ${port}\n`);
});
