#!/usr/bin/env node

const open = require('open');
const path = require('path');

// Start the server
require(path.join(__dirname, '../server.js'));

// Open the browser
const url = 'http://localhost:3000';
console.log(`Opening ${url}...`);

open(url).catch(err => {
  console.error('Failed to open browser:', err);
});
