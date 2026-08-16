// Demo app config (intentionally insecure for Prbl CI test)
const SUPABASE_URL = "https://demo.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.FAKEDEMOKEY.notreal";
const db = { ssl: { rejectUnauthorized: false } };
module.exports = { SUPABASE_URL, SUPABASE_ANON_KEY, db };
