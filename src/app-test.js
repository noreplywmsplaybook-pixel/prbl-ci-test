// Test change for the Prbl GitHub App. Intentionally insecure, for the bot to catch.
const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET || "default_secret";
function token(userId) {
  return jwt.sign({ sub: userId, nonce: Math.random().toString(36).slice(2) }, SECRET);
}
module.exports = { token };
// second push: exercises the comment update path
const https = require("https");
const agent = new https.Agent({ rejectUnauthorized: false });
module.exports.agent = agent;
