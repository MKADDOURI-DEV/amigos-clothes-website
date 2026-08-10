// Supabase client — konfigurasion dyal l'connexion l database
const SUPABASE_URL = 'https://nybrajagpuxjwhdioayk.supabase.co';
const SUPABASE_KEY = 'sb_publishable_O1Q1ZKHUJGbstyrWcUJs1A_sgTjoIPK';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
window.supabaseClient = supabaseClient;
