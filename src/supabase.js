import { createClient } from "@supabase/supabase-js";
const SUPABASE_URL = "https://sphqolclnfrrlpakdwko.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNwaHFvbGNsbmZycmxwYWtkd2tvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5NzczMDMsImV4cCI6MjA5NTU1MzMwM30.QQi3w6PTvhi6H8tIKqPj70SB-QpryWKgWmyg6QRnHgU";
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
