import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://bpvsmanmkklrobojxoig.supabase.co";
const SUPABASE_KEY = "sb_publishable_b7YJb2X99bCQqUdGw__7bA_gzk31CE6";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);