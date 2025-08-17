// Configuration file for Speechify Pro
// All environment variables and configuration values are centralized here

export const config = {
  // Site Configuration
  site: {
    name: import.meta.env.VITE_SITE_NAME || 'Speechify Pro',
    url: import.meta.env.VITE_SITE_URL || 'https://speechify-pro.vercel.app',
    supportEmail: import.meta.env.VITE_SUPPORT_EMAIL || 'support@speechifypro.com',
    fromEmail: import.meta.env.VITE_FROM_EMAIL || 'no-reply@speechifypro.com',
  },
  
  // Supabase Configuration
  supabase: {
    url: import.meta.env.VITE_SUPABASE_URL,
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
  },
  
  // Development Configuration
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
};

// Validate required environment variables
export const validateConfig = () => {
  const requiredVars = [
    'VITE_SUPABASE_URL',
    'VITE_SUPABASE_ANON_KEY',
  ];
  
  const missingVars = requiredVars.filter(
    varName => !import.meta.env[varName]
  );
  
  if (missingVars.length > 0) {
    console.error('Missing required environment variables:', missingVars);
    console.error('Please check your .env file');
    return false;
  }
  
  return true;
};
