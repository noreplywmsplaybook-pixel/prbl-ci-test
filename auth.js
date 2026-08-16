// New auth module (also intentionally insecure)
const crypto = require("crypto");
function makeToken() { return Math.random().toString(36); } // weak randomness
function compare(a, b) { return a == b; } // non-constant-time compare
module.exports = { makeToken, compare };
