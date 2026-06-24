const axios = require('axios');
const fs = require('fs');

async function testLogin() {
  try {
    console.log("Checking DB or we need credentials...");
  } catch(e) {
    console.error(e.message);
  }
}
testLogin();
