# Environment Setup Guide

## Setting Up Your Environment Variables

This project uses environment variables to securely store sensitive information like API keys.

### Quick Setup

1. **Copy the example file:**
   ```bash
   cd client
   cp .env.example .env
   ```

2. **Edit the `.env` file and add your Gemini API key:**
   ```env
   REACT_APP_GEMINI_API_KEY=your_actual_api_key_here
   REACT_APP_GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/openai/chat/completions
   REACT_APP_GEMINI_MODEL=gemini-2.5-flash
   ```

3. **Get your Gemini API key:**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Sign in with your Google account
   - Click "Create API Key"
   - Copy the key and paste it into your `.env` file

4. **Restart the development server:**
   ```bash
   npm start
   ```

### Important Notes

⚠️ **Security:**
- Never commit your `.env` file to version control
- The `.env` file is already in `.gitignore`
- Share only the `.env.example` file (without real keys)

✅ **React Environment Variables:**
- All React environment variables must start with `REACT_APP_`
- Changes to `.env` require restarting the dev server
- Environment variables are embedded at build time

### Verification

After setup, check the browser console when generating slides. You should see:
```
🚀 Starting generation: X slides about "Your Topic"
```

If you see an API key error:
```
❌ REACT_APP_GEMINI_API_KEY is not set in environment variables
```

Make sure:
1. Your `.env` file exists in the `client/` directory
2. The variable name starts with `REACT_APP_`
3. You've restarted the dev server

### For Collaborators

If you're cloning this repository:

1. Copy `.env.example` to `.env`
2. Get your own Gemini API key
3. Add it to your local `.env` file
4. Never share your actual API key

### Production Deployment

For production (Vercel, Netlify, etc.):

1. Add environment variables in your hosting platform's dashboard
2. Use the same variable names (with `REACT_APP_` prefix)
3. Do not include `.env` in your deployment

### Troubleshooting

**Problem:** API calls fail with "undefined" error  
**Solution:** Ensure `.env` file exists and dev server was restarted

**Problem:** Changes to `.env` not working  
**Solution:** Stop and restart `npm start`

**Problem:** API key still hardcoded  
**Solution:** Clear browser cache and rebuild
