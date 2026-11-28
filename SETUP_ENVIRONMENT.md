# TensiCare Platform - Environment Setup Guide

This guide explains how to properly configure environment variables for both frontend and backend of the TensiCare platform.

## Quick Links

- **Backend Environment Docs**: `tensicare-backend/ENVIRONMENT.md`
- **Frontend Environment Docs**: `tensicare-frontend/ENVIRONMENT.md`
- **Backend .env Template**: `tensicare-backend/.env.example`
- **Frontend .env Template**: `tensicare-frontend/.env.example`

## Overview

The TensiCare platform consists of:
- **Frontend**: React app (Vite) running on port 5173
- **Backend**: Express.js API running on port 3000
- **Database**: Supabase PostgreSQL
- **AI**: Google Gemini API

Each part has its own environment configuration.

---

## Step-by-Step Setup

### 1. Backend Setup

#### Step 1a: Create Backend .env File

```bash
cd tensicare-backend
cp .env.example .env
```

#### Step 1b: Get Supabase Credentials

1. Go to [supabase.com](https://supabase.com) and sign in
2. Create a new project or select existing
3. Go to **Project Settings** → **API**
4. Copy the following:
   - **Project URL** → `SUPABASE_URL`
   - **anon public** key → `SUPABASE_KEY`
   - **service_role secret** key → `SUPABASE_SERVICE_ROLE_KEY`

5. Paste into `tensicare-backend/.env`:
   ```bash
   SUPABASE_URL=https://xyzabc123.supabase.co
   SUPABASE_KEY=eyJhbGc...
   SUPABASE_SERVICE_ROLE_KEY=eyJhbGc...
   ```

#### Step 1c: Get Google Gemini API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Search for "Generative Language API" and enable it
4. Go to **APIs & Services** → **Credentials**
5. Click **Create Credentials** → **API Key**
6. Copy the key into `.env`:
   ```bash
   GEMINI_API_KEY=AIzaSyDxxx...
   GEMINI_MODEL=gemini-pro
   ```

#### Step 1d: Set Admin Password and Secrets

Generate secure values:

**Option 1: Using OpenSSL (Linux/Mac)**
```bash
# Generate ADMIN_PASSWORD:
openssl rand -base64 12

# Generate JWT_SECRET:
openssl rand -hex 32
```

**Option 2: Using Node.js**
```bash
# Generate ADMIN_PASSWORD:
node -e "console.log(require('crypto').randomBytes(12).toString('base64'))"

# Generate JWT_SECRET:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

**Option 3: Using Windows PowerShell**
```powershell
# Generate random password
$bytes = New-Object Byte[] 12
(New-Object Security.Cryptography.RNGCryptoServiceProvider).GetBytes($bytes)
[Convert]::ToBase64String($bytes)
```

Paste values into `.env`:
```bash
ADMIN_PASSWORD=your-generated-password
JWT_SECRET=your-generated-secret
```

#### Step 1e: Verify Backend Configuration

```bash
# Navigate to backend directory
cd tensicare-backend

# Install dependencies
npm install

# Validate environment variables
npx tsx src/utils/validateEnv.ts
```

Expected output:
```
✅ All environment variables are valid!
🚀 Ready to start the application.
```

#### Step 1f: Start Backend Server

```bash
npm run dev
```

Expected output:
```
Server running at http://localhost:3000
✓ Connected to Supabase
✓ Gemini API ready
```

---

### 2. Frontend Setup

#### Step 2a: Create Frontend .env.local File

```bash
cd tensicare-frontend
cp .env.example .env.local
```

#### Step 2b: Configure Backend Connection

Edit `tensicare-frontend/.env.local`:
```bash
VITE_API_URL=http://localhost:3000
VITE_APP_NAME=TensiCare
VITE_DEBUG=true
VITE_REQUEST_TIMEOUT=30000
VITE_SESSION_TIMEOUT=14400000
```

#### Step 2c: Install Dependencies

```bash
# Navigate to frontend directory
cd tensicare-frontend

# Install dependencies
npm install
```

#### Step 2d: Start Frontend Development Server

```bash
npm run dev
```

Expected output:
```
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

### 3. Test the Connection

#### Verify Backend is Accessible

Open in browser or terminal:
```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:45.123Z"
}
```

#### Verify Frontend Can Reach Backend

1. Open browser: `http://localhost:5173`
2. Open Developer Console (F12)
3. Check for any CORS errors
4. Try visiting `/` - should load without console errors

#### Test a Sample API Endpoint

```bash
# Get materials (no authentication required)
curl http://localhost:3000/api/materials
```

---

## Environment Variables Reference

### Backend Variables

| Variable | Required | Type | Example |
|----------|----------|------|---------|
| `NODE_ENV` | Yes | String | `development` |
| `PORT` | Yes | Number | `3000` |
| `API_URL` | Yes | URL | `http://localhost:3000` |
| `CORS_ORIGIN` | Yes | URL | `http://localhost:5173` |
| `SUPABASE_URL` | Yes | URL | `https://abc.supabase.co` |
| `SUPABASE_KEY` | Yes | String | UUID |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | String | UUID |
| `GEMINI_API_KEY` | Yes | String | `AIzaSy...` |
| `GEMINI_MODEL` | Yes | String | `gemini-pro` |
| `ADMIN_PASSWORD` | Yes | String | 8+ chars |
| `JWT_SECRET` | Yes | String | 32+ chars |
| `LOG_LEVEL` | No | String | `info` |

### Frontend Variables

| Variable | Required | Type | Example |
|----------|----------|------|---------|
| `VITE_API_URL` | Yes | URL | `http://localhost:3000` |
| `VITE_APP_NAME` | Yes | String | `TensiCare` |
| `VITE_DEBUG` | No | Boolean | `true` |
| `VITE_REQUEST_TIMEOUT` | No | Number | `30000` |
| `VITE_SESSION_TIMEOUT` | No | Number | `14400000` |

---

## Troubleshooting

### "Cannot connect to Supabase"

**Check**:
1. `SUPABASE_URL` is not empty
2. `SUPABASE_URL` is correct format (`*.supabase.co`)
3. Supabase project is active
4. Network connectivity

**Fix**:
```bash
# Verify URL is correct
curl https://your-project.supabase.co

# Should return Supabase response or 404, not connection error
```

### "CORS error from frontend"

**Cause**: Backend `CORS_ORIGIN` doesn't match frontend URL

**Check**:
1. Backend `.env` has correct `CORS_ORIGIN`
   ```bash
   # If frontend on localhost:5173, backend needs:
   CORS_ORIGIN=http://localhost:5173
   ```
2. Backend server restarted after changing `CORS_ORIGIN`

**Fix**:
```bash
# Backend .env
CORS_ORIGIN=http://localhost:5173

# Then restart backend:
npm run dev
```

### "Gemini API key invalid"

**Check**:
1. API key is not empty
2. API key format looks correct (long alphanumeric string)
3. "Generative Language API" is enabled in Google Cloud

**Fix**:
1. Go to Google Cloud Console
2. Create new API key
3. Copy full key to `GEMINI_API_KEY`

### Backend won't start - "PORT already in use"

**Cause**: Another process using port 3000

**Fix**:
```bash
# Option 1: Use different port
PORT=3001 npm run dev

# Option 2: Kill process using port 3000 (Linux/Mac):
lsof -i :3000
kill -9 <PID>
```

### Frontend shows "Cannot GET" errors

**Cause**: Frontend trying to reach backend at wrong URL

**Check**:
1. `VITE_API_URL` in `.env.local` is correct
2. Backend is running on that port
3. No typos in URL

**Fix**:
```bash
# .env.local
VITE_API_URL=http://localhost:3000

# Restart frontend:
npm run dev
```

---

## Security Checklist

Before sharing or committing code:

### Never Commit to Git

- [ ] `.env` file (backend)
- [ ] `.env.local` file (frontend)
- [ ] `.env.*.local` files (any local envs)

### Keep Secret

- [ ] `SUPABASE_SERVICE_ROLE_KEY` - Only on backend
- [ ] `GEMINI_API_KEY` - Only on backend
- [ ] `ADMIN_PASSWORD` - Only on backend
- [ ] `JWT_SECRET` - Only on backend

### .gitignore Should Include

```bash
.env
.env.*.local
.env.local
.env.production
```

### Safe to Share

- [ ] `.env.example` (template only, no real values)
- [ ] Configuration code
- [ ] Documentation

---

## Production Deployment

### Backend Deployment (Railway/Render)

1. Connect GitHub repository
2. Set environment variables in deployment dashboard:
   ```
   NODE_ENV=production
   SUPABASE_URL=https://prod-project.supabase.co
   SUPABASE_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   GEMINI_API_KEY=...
   ADMIN_PASSWORD=...
   JWT_SECRET=...
   CORS_ORIGIN=https://your-frontend-domain.com
   API_URL=https://api.your-domain.com
   LOG_LEVEL=info
   ```

3. Deploy

### Frontend Deployment (Vercel)

1. Connect GitHub repository
2. Set environment variables in Vercel dashboard:
   ```
   VITE_API_URL=https://api.your-domain.com
   VITE_APP_NAME=TensiCare
   VITE_DEBUG=false
   ```

3. Deploy

---

## Development Workflow

### Starting Fresh Development Session

```bash
# Terminal 1: Backend
cd tensicare-backend
npm run dev

# Terminal 2: Frontend
cd tensicare-frontend
npm run dev

# Then open browser:
# http://localhost:5173
```

### Restarting After Changes

**If you change .env file:**
1. Stop the server (Ctrl+C)
2. Clear cache if needed
3. Restart server (`npm run dev`)

**If you change code:**
- With `npm run dev`, changes auto-reload (hot reload)
- No restart needed

---

## Next Steps

After setup is complete:

1. ✅ Verify both servers are running
2. ✅ Test connection with curl/browser
3. ✅ Check for console errors
4. ✅ Read detailed docs:
   - Backend: `tensicare-backend/ENVIRONMENT.md`
   - Frontend: `tensicare-frontend/ENVIRONMENT.md`
5. ✅ Start development!

---

## Support

For issues with environment setup:

1. Check the specific documentation:
   - Backend: `tensicare-backend/ENVIRONMENT.md`
   - Frontend: `tensicare-frontend/ENVIRONMENT.md`

2. Common issues above

3. Check log files:
   ```bash
   # Backend logs
   cd tensicare-backend
   tail -f logs/tensicare-$(date +%Y-%m-%d).log
   ```

---

## Useful Commands Reference

```bash
# Backend commands
cd tensicare-backend
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Compile TypeScript
npm run lint         # Check code style
npm run lint:fix     # Fix code style
npm test             # Run tests

# Frontend commands
cd tensicare-frontend
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Check code style

# Validation
cd tensicare-backend
npx tsx src/utils/validateEnv.ts  # Validate environment
```

---

## Document Versions

| File | Purpose | Audience |
|------|---------|----------|
| `SETUP_ENVIRONMENT.md` (this file) | Quick start and troubleshooting | Everyone |
| `tensicare-backend/ENVIRONMENT.md` | Detailed backend variables | Backend developers |
| `tensicare-frontend/ENVIRONMENT.md` | Detailed frontend variables | Frontend developers |
| `.env.example` files | Templates | Reference |

---

**Last Updated**: January 2024  
**TensiCare Team**
