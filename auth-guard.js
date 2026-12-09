
import { supabase } from "./supabase-config.js";

const { data, error } = await supabase.auth.getSession();

if (error || !data.session) {
  window.location.replace("login.html");
}
