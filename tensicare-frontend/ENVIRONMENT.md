# Frontend Environment Variables Documentation

## Overview

TensiCare frontend requires specific environment variables configured for Vite. This document explains every variable and how to set it up.

**Important**: All `VITE_` prefixed variables are **publicly visible** in the browser. Never put secrets (API keys, passwords, tokens) in frontend environment variables.

**Table of Contents:**
1. [Quick Start](#quick-start)
2. [Backend API Configuration](#backend-api-configuration)
3. [Application Settings](#application-settings)
4. [Session Configuration](#session-configuration)
5. [Environment-Specific Setup](#environment-specific-setup)
6. [Security Best Practices](#security-best-practices)
7. [Troubleshooting](#troubleshooting)

---

## Quick Start

### For Development

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Update the values:
   ```bash
   VITE_API_URL=http://localhost:3000
   VITE_APP_NAME=TensiCare
   VITE_DEBUG=true
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

4. Browser will open at `http://localhost:5173`

---

## Backend API Configuration

### VITE_API_URL

- **Purpose**: Base URL for all backend API requests
- **Type**: URL string
- **Required**: Yes
- **Default**: `http://localhost:3000`
- **Examples**:
  - **Development**: `VITE_API_URL=http://localhost:3000`
  - **Production**: `VITE_API_URL=https://api.tensicare.example.com`

#### How It Works

All API requests from frontend are made to this URL:
```javascript
// If VITE_API_URL=http://localhost:3000
// Then:
GET http://localhost:3000/api/materials
POST http://localhost:3000/api/chat
GET http://localhost:3000/api/surveys/sus
```

#### Requirements

- **Must include protocol**: `http://` or `https://`
- **Development**: Can use `http://localhost:3000`
- **Production**: Must use `https://` (secure)
- **Must match backend CORS_ORIGIN**: Backend must allow requests from frontend URL

#### Common Values

```
Development:
  Frontend runs on: http://localhost:5173
  Backend runs on: http://localhost:3000
  VITE_API_URL=http://localhost:3000

Production:
  Frontend deployed to: https://tensicare.example.com
  Backend deployed to: https://api.tensicare.example.com
  VITE_API_URL=https://api.tensicare.example.com
```

#### Troubleshooting

**Issue: "CORS error - Request blocked"**
- Backend's `CORS_ORIGIN` doesn't match frontend URL
- Check backend `.env` file has correct `CORS_ORIGIN`
- Restart backend server

**Issue: "Connection refused"**
- Backend server not running
- Backend URL is incorrect in `VITE_API_URL`
- Check backend is running on the correct port

---

## Application Settings

### VITE_APP_NAME

- **Purpose**: Application name displayed throughout UI
- **Type**: String
- **Required**: Yes
- **Default**: `TensiCare`
- **Example**: `VITE_APP_NAME=TensiCare`

#### Where It's Used

- Browser tab title: `TensiCare - Platform Edukasi Obat`
- Header/Logo area
- Error messages: "TensiCare encountered an error"
- Document titles
- Footer attribution

#### How to Change

If you need a different name for a custom deployment:
```bash
# Example for a regional variant:
VITE_APP_NAME=TensiCare Yogyakarta
```

Then all UI text updates automatically.

---

### VITE_DEBUG

- **Purpose**: Enable detailed debugging in development
- **Type**: Boolean (`true` or `false`)
- **Default**: `false`
- **Examples**:
  - **Development**: `VITE_DEBUG=true`
  - **Production**: `VITE_DEBUG=false`

#### What It Does

**When enabled (`true`):**
- Detailed console logs from components
- API request/response logging
- State changes logged
- Form validation details
- Timing information
- Component render logs

**When disabled (`false`):**
- Minimal console output
- Production optimizations
- Smaller bundle size

#### Usage in Code

```javascript
// In React components:
if (import.meta.env.VITE_DEBUG) {
  console.log('Detailed debugging info');
}
```

#### Typical Setup

```
Development:
  VITE_DEBUG=true

Production:
  VITE_DEBUG=false
```

---

### VITE_REQUEST_TIMEOUT

- **Purpose**: API request timeout in milliseconds
- **Type**: Number (milliseconds)
- **Default**: `30000`
- **Example**: `VITE_REQUEST_TIMEOUT=30000`

#### What It Does

If backend doesn't respond within this time, request fails:
```javascript
// 30000 = 30 seconds
// If backend takes longer than 30 seconds, request times out
// User sees "Request timeout" error
```

#### Recommended Values

| Scenario | Value | Notes |
|----------|-------|-------|
| Development | `60000` | Allow more time for debugging |
| Staging | `30000` | Normal timeout |
| Production | `30000` | Standard timeout |
| Slow connections | `45000` | Increase for reliability |
| Fast connections | `20000` | Stricter timeout |

#### How to Calculate

Consider:
- Expected response time: 1-5 seconds
- Network latency: 100-500ms
- Safety margin: 2x expected time
- Formula: `(expected_time + latency) * 2`

---

### VITE_SESSION_TIMEOUT

- **Purpose**: Session expiration time in milliseconds
- **Type**: Number (milliseconds)
- **Default**: `14400000` (4 hours)
- **Example**: `VITE_SESSION_TIMEOUT=14400000`

#### What It Does

After inactivity, user session expires and must start over:
```javascript
// 14400000 ms = 14,400 seconds = 240 minutes = 4 hours
// After 4 hours of inactivity, session ends
// User is returned to home/consent screen
```

#### Common Values

| Duration | Milliseconds | Use Case |
|----------|-------------|----------|
| 30 minutes | `1800000` | High security |
| 1 hour | `3600000` | Medical settings |
| 2 hours | `7200000` | Standard |
| 4 hours | `14400000` | Default (current) |
| 8 hours | `28800000` | Long sessions |

#### Privacy Considerations

- **Shorter timeouts** = Better security, more user interruptions
- **Longer timeouts** = Better UX, potential security risk
- For health data: 1-4 hours typical
- Current default (4 hours) is appropriate for Puskesmas use

---

## Environment-Specific Setup

### Development Environment

Create `.env.local`:
```bash
# Backend Connection
VITE_API_URL=http://localhost:3000

# App Settings
VITE_APP_NAME=TensiCare
VITE_DEBUG=true

# Timeouts (more lenient for development)
VITE_REQUEST_TIMEOUT=60000
VITE_SESSION_TIMEOUT=28800000  # 8 hours for dev convenience
```

**Characteristics**:
- Detailed console logging
- Longer timeouts for debugging
- Longer session timeout
- Backend on localhost
- Hot reload enabled

---

### Production Environment

Create `.env.production`:
```bash
# Backend Connection
VITE_API_URL=https://api.tensicare.example.com

# App Settings
VITE_APP_NAME=TensiCare
VITE_DEBUG=false

# Timeouts (strict for production)
VITE_REQUEST_TIMEOUT=30000
VITE_SESSION_TIMEOUT=14400000  # 4 hours
```

**Characteristics**:
- No debug logging
- Standard timeouts
- HTTPS URLs required
- Built and optimized
- Error handling active

---

### Staging Environment

Create `.env.staging`:
```bash
# Backend Connection
VITE_API_URL=https://staging-api.tensicare.example.com

# App Settings
VITE_APP_NAME=TensiCare (Staging)
VITE_DEBUG=false

# Standard timeouts
VITE_REQUEST_TIMEOUT=30000
VITE_SESSION_TIMEOUT=14400000
```

**Characteristics**:
- Like production but with test data
- Identify as staging in UI
- Used for testing before production

---

## Security Best Practices

### ⚠ Important: Frontend Variables Are Public

All `VITE_` prefixed variables are **visible in the browser**:
- Inspect element to see values
- Network tab shows values
- JavaScript console can access them
- Sent in every API request

### Never Put Secrets Here

❌ **DO NOT PUT:**
- API keys (Gemini, Supabase, etc.)
- Authentication tokens
- Passwords
- Private URLs
- Database credentials
- Private keys

✅ **Safe to put:**
- Backend URL
- App name
- Debug flag
- Timeout values
- Public configuration

### How Backend Secrets Are Protected

Backend environment variables (`.env`) are:
- **Only on server** - never sent to browser
- **Not visible** in network requests
- **Protected** from exposure
- **Secure** for sensitive values

```
Frontend (.env.local):              Backend (.env):
✓ VITE_API_URL                     ✓ GEMINI_API_KEY (SECRET)
✓ VITE_APP_NAME                    ✓ JWT_SECRET (SECRET)
✓ VITE_DEBUG                        ✓ SUPABASE_SERVICE_ROLE_KEY (SECRET)
✓ VITE_REQUEST_TIMEOUT             ✓ ADMIN_PASSWORD (SECRET)
(all public, safe)                 (all private, never exposed)
```

### Version Control

**Git Configuration:**
```bash
# .gitignore - Never commit environment files:
.env.local
.env.*.local
.env
.env.*
```

**What to commit:**
- ✅ `.env.example` - Template only
- ✅ Configuration code
- ❌ `.env.local` - Local values only
- ❌ `.env.production` - Production secrets

---

## Troubleshooting

### Issue: "VITE_API_URL is not defined"

**Cause**: Variable not set in .env.local

**Solution**:
1. Check `.env.local` exists (not just `.env.example`)
2. Verify `VITE_API_URL=...` is in the file
3. Restart dev server: `npm run dev`

---

### Issue: API requests showing "CORS error"

**Cause**: Backend CORS is not configured for frontend

**Solution**:
1. Check backend `.env` has correct `CORS_ORIGIN`
   ```
   # Backend .env should have:
   CORS_ORIGIN=http://localhost:5173  (for development)
   CORS_ORIGIN=https://tensicare.example.com  (for production)
   ```
2. Restart backend server
3. Try frontend request again

---

### Issue: "Connection refused" error

**Cause**: Backend server not running or wrong URL

**Solution**:
1. Check backend is running:
   ```bash
   curl http://localhost:3000/health
   ```
2. Verify `VITE_API_URL` matches backend:
   ```bash
   # If backend on port 3000:
   VITE_API_URL=http://localhost:3000
   ```
3. Start backend server if not running

---

### Issue: Requests timing out

**Cause**: Backend is slow or timeout is too short

**Solution**:
1. Check backend logs for errors
2. Increase `VITE_REQUEST_TIMEOUT`:
   ```bash
   # Try 60 seconds for debugging:
   VITE_REQUEST_TIMEOUT=60000
   ```
3. Optimize backend performance if consistently slow

---

### Issue: Can't see changes after updating .env

**Cause**: Dev server cached old values

**Solution**:
1. Stop dev server: `Ctrl+C`
2. Clear cache: `rm -rf node_modules/.vite` (or delete `.vite` folder)
3. Restart: `npm run dev`

---

## Reference

### Variable Checklist

Before deploying:

- [ ] `VITE_API_URL` points to correct backend
- [ ] `VITE_API_URL` uses `https://` in production
- [ ] `VITE_APP_NAME` is correct for environment
- [ ] `VITE_DEBUG` is `false` in production
- [ ] `.env.local` is in `.gitignore`
- [ ] `.env.example` has only placeholder values
- [ ] All variables have values (no empty strings)

### Environment Files Summary

```
.env.example
├─ Shows all available variables
├─ Has placeholder values
└─ Committed to git ✓

.env.local
├─ Your development configuration
├─ Has real values for your machine
└─ Never committed (in .gitignore) ✓

.env.production / .env.staging
├─ Values for each environment
├─ Created during deployment
└─ Never committed (in .gitignore) ✓
```

### Common Terminal Commands

```bash
# Copy template to local:
cp .env.example .env.local

# Start development:
npm run dev

# Build for production:
npm run build

# Preview production build:
npm run preview

# Check for unused env variables:
npm run check:env  # (if script exists)
```

---

## Questions?

Refer to:
1. `.env.example` - Template with all variables
2. `vite.config.ts` - Vite configuration
3. `src/config/api.ts` - How API_URL is used
4. Frontend README.md - Setup instructions

---

## Related Documentation

- [Vite Environment Variables](https://vitejs.dev/guide/env-and-modes.html)
- [Best Practices for Secrets](https://12factor.net/config)
- [Frontend Security](https://owasp.org/www-community/attacks/xss/)
