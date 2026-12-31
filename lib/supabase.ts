import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://kjxbhriymvyrczxnwbmc.supabase.co";
const supabaseKey = "sb_publishable_1tEmZchb3NZvhVdUooMGBw_4Hd0bk_6";

export const supabase = createClient(supabaseUrl, supabaseKey);