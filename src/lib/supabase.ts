import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://' + 'dwcaxauxfybqjlmkbrab' + '.supabase.co';
const supabaseKey = 'sb_publishable_t5f6mtEHWdKhLWhFGCmH3g_-Gd0lFSe';

export const supabase = createClient(supabaseUrl, supabaseKey);
