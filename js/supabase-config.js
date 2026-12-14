/**
 * Suvin Steels - Supabase Database & Auth Configuration
 * 
 * Replace the SUPABASE_URL and SUPABASE_ANON_KEY with your project credentials 
 * from https://supabase.com/dashboard/project/_/settings/api
 */

window.ENV_CONFIG = {
    // Paste your Supabase Project URL here:
    SUPABASE_URL: window.localStorage.getItem('suvin_custom_supabase_url') || 'https://YOUR_SUPABASE_PROJECT_ID.supabase.co',

    // Paste your Supabase Public 'anon' Key here:
    SUPABASE_ANON_KEY: window.localStorage.getItem('suvin_custom_supabase_key') || 'YOUR_SUPABASE_ANON_KEY',

    // Local Storage Key Prefix
    STORAGE_KEY_BLOGS: 'suvin_db_blogs',
    STORAGE_KEY_PRODUCTS: 'suvin_db_products',
    STORAGE_KEY_AUTH: 'suvin_admin_auth',

    // Default Demo Admin Credentials for offline/pre-setup testing
    DEMO_ADMIN: {
        email: 'admin@suvinsteels.com',
        password: 'admin'
    }
};
