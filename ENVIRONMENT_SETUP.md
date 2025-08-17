# Environment Variables Setup - Security Update

## Overview
This document outlines the security improvements made to Speechify Pro by removing hardcoded API keys and configuration values and moving them to environment variables.

## Changes Made

### 1. Created `.env.example` File
- Comprehensive template with all required environment variables
- Clear separation between frontend (VITE_ prefix) and backend variables
- Detailed documentation and usage notes

### 2. Updated `.gitignore`
- Added `.env*` files to prevent accidental commits of sensitive data
- Protects API keys and configuration from being exposed in version control

### 3. Created Configuration Management (`src/config/index.ts`)
- Centralized configuration management for the React application
- Environment variable validation on app startup
- Fallback values for non-critical configuration

### 4. Updated Supabase Client (`src/integrations/supabase/client.ts`)
- Removed hardcoded Supabase URL and API key
- Now uses environment variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Added configuration validation

### 5. Updated Supabase Edge Functions
- **Advanced Speech Analysis Function**: Removed hardcoded site URLs and names
- **Send Analysis Notification Function**: Removed hardcoded SendGrid API key
- All functions now use environment variables for configuration

### 6. Updated React Components
- **Privacy Policy Page**: Support email now uses configuration
- **Terms of Service Page**: Support email now uses configuration  
- **Footer Component**: Site name now uses configuration
- All hardcoded values replaced with configurable options

### 7. Updated README.md
- Added comprehensive environment variable setup instructions
- Clear step-by-step guide for new developers
- Security best practices and important notes

## Environment Variables Required

### Frontend (VITE_ prefix)
```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_SITE_NAME=Speechify Pro
VITE_SITE_URL=https://your-site-url.com
VITE_SUPPORT_EMAIL=support@yourdomain.com
VITE_FROM_EMAIL=no-reply@yourdomain.com
```

### Backend (Supabase Edge Functions)
```bash
SENDGRID_API_KEY=your_sendgrid_api_key
HUGGING_FACE_ACCESS_TOKEN=your_huggingface_token
OPENROUTER_API_KEY=your_openrouter_api_key
SITE_URL=https://your-site-url.com
SITE_NAME=Speechify Pro
FROM_EMAIL=no-reply@yourdomain.com
SUPPORT_EMAIL=support@yourdomain.com
```

## Security Benefits

1. **No More Hardcoded Secrets**: All API keys and sensitive configuration removed from source code
2. **Environment-Specific Configuration**: Different values for development, staging, and production
3. **Secure Deployment**: API keys can be managed securely in hosting platforms
4. **Team Collaboration**: Developers can use their own API keys without exposing them
5. **Version Control Safety**: Sensitive data is never committed to Git

## Setup Instructions

1. Copy `.env.example` to `.env`
2. Fill in your actual API keys and configuration values
3. Never commit the `.env` file to version control
4. For production, set environment variables in your hosting platform

## Files Modified

- `.gitignore` - Added environment file exclusions
- `src/config/index.ts` - New configuration management file
- `src/integrations/supabase/client.ts` - Updated to use environment variables
- `supabase/functions/advanced-speech-analysis/index.ts` - Removed hardcoded values
- `supabase/functions/send-analysis-notification/index.ts` - Removed hardcoded API key
- `src/pages/Privacy.tsx` - Updated to use configuration
- `src/pages/Terms.tsx` - Updated to use configuration
- `src/components/Footer.tsx` - Updated to use configuration
- `README.md` - Added setup instructions
- `.env.example` - New environment template file

## Next Steps

1. **Immediate**: Set up your `.env` file with actual values
2. **Development**: Test the application with environment variables
3. **Production**: Configure environment variables in your hosting platform
4. **Team**: Share the `.env.example` file with your team members
5. **Monitoring**: Regularly rotate API keys and monitor for security issues

## Security Best Practices

- Rotate API keys regularly
- Use different API keys for development and production
- Monitor API usage for suspicious activity
- Never share API keys in code reviews or discussions
- Use environment-specific configuration files
- Implement proper access controls for sensitive operations
