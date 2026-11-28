# Deployment Configuration Guide

This document provides setup instructions for automatic deployment via CI/CD pipeline.

## Overview

The TensiCare Platform uses:
- **Frontend**: Vercel (automatic deployment on push to main)
- **Backend**: Railway or Render (manual webhook setup or CLI)
- **CI/CD**: GitHub Actions (automated testing & validation)

## Frontend Deployment (Vercel)

### Prerequisites
- Vercel account (https://vercel.com)
- GitHub repository connected to Vercel

### Setup Steps

1. **Connect GitHub to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Select `tensicare-frontend` as root directory

2. **Configure Environment Variables**
   - In Vercel Project Settings → Environment Variables
   - Add the following variables:

   ```
   VITE_API_URL=https://api.tensicare.com (production)
   VITE_API_URL=https://api-staging.tensicare.com (staging)
   ```

3. **Build Settings**
   - Framework: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Automatic Deployment**
   - Push to `main` branch → Production deployment
   - Push to `develop` branch → Preview/staging deployment

5. **Preview Deployments**
   - Every pull request gets an auto-generated preview URL
   - Format: `https://tensicare-frontend-[branch].vercel.app`

### Monitoring Deployments

```
Vercel Dashboard:
├── Deployments tab → View all deploys and status
├── Logs → Build and runtime logs
├── Analytics → Performance metrics
└── Settings → Configuration management
```

## Backend Deployment (Railway)

### Prerequisites
- Railway account (https://railway.app)
- GitHub repository connected to Railway

### Setup Steps

1. **Create Railway Project**
   - Go to https://railway.app
   - New Project → Deploy from GitHub
   - Select your repository
   - Choose `tensicare-backend` root directory

2. **Configure Environment Variables**
   - In Railway Project → Variables
   - Add required variables:

   ```
   NODE_ENV=production
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_KEY=your-anonymous-key
   SUPABASE_ADMIN_KEY=your-admin-key
   GEMINI_API_KEY=your-gemini-api-key
   ADMIN_PASSWORD=your-secure-password
   PORT=3000
   ```

3. **Build Configuration**
   - Create `railway.json` in backend root:

   ```json
   {
     "build": {
       "builder": "nixpacks"
     },
     "deploy": {
       "startCommand": "npm start",
       "buildCommand": "npm run build"
     }
   }
   ```

4. **Connect to Database**
   - Add Supabase PostgreSQL to Railway project
   - Or configure external database connection

5. **Enable Automatic Deployment**
   - Railway Settings → Deployments
   - Enable "Automatic deployments on push"
   - Select branch (main or develop)

### Railway Deployment Script

Create `.github/workflows/deploy-railway.yml`:

```yaml
name: Deploy Backend to Railway

on:
  push:
    branches: [main]
    paths:
      - 'tensicare-backend/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Deploy to Railway
        uses: railway-app/actions@v1
        with:
          token: ${{ secrets.RAILWAY_TOKEN }}
          service: tensicare-backend
```

## Backend Deployment (Render)

### Prerequisites
- Render account (https://render.com)
- GitHub repository connected to Render

### Setup Steps

1. **Create Render Service**
   - Go to https://render.com
   - New Service → Web Service
   - Connect GitHub repository
   - Select backend repository/branch

2. **Configuration**
   - Environment: Node
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Root Directory: `tensicare-backend`

3. **Environment Variables**
   - In Render Dashboard → Environment
   - Add same variables as Railway config above

4. **Auto-Deploy**
   - Render auto-deploys on push to connected branch
   - No additional configuration needed

### Render Deployment Script

Create `.github/workflows/deploy-render.yml`:

```yaml
name: Deploy Backend to Render

on:
  push:
    branches: [main]
    paths:
      - 'tensicare-backend/**'

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Deploy to Render
        env:
          RENDER_DEPLOY_HOOK: ${{ secrets.RENDER_DEPLOY_HOOK }}
        run: |
          curl "$RENDER_DEPLOY_HOOK"
```

## GitHub Actions Secrets

Configure these secrets in GitHub repository settings:

```
Settings → Secrets and variables → Actions → New repository secret

Secrets to add:
├── RAILWAY_TOKEN (for Railway deployments)
├── RENDER_DEPLOY_HOOK (for Render deployments)
├── VERCEL_TOKEN (optional, for Vercel CLI)
├── SUPABASE_URL
├── SUPABASE_KEY
├── GEMINI_API_KEY
└── ADMIN_PASSWORD
```

## Deployment Flow

```
Local Development
    ↓
Push to GitHub (main or develop)
    ↓
GitHub Actions CI/CD Pipeline
├── Lint checks ✓
├── Type checking ✓
├── Build validation ✓
├── Security checks ✓
└── Tests (if configured) ✓
    ↓
If all checks pass:
├── Vercel auto-deploys frontend
├── Railway/Render webhook triggers backend deploy
└── Environment variables loaded from secrets
    ↓
Production/Staging Live ✅
```

## Deployment Status & Monitoring

### Vercel Monitoring
- Dashboard: https://vercel.com/dashboard
- Deployments → View logs and rollback if needed
- Analytics → Performance monitoring
- Alerts → Email notifications on deployment failure

### Railway Monitoring
- Dashboard: https://railway.app
- Logs → Real-time backend logs
- Monitoring → CPU, Memory, Network usage
- Alerts → Slack/email integration

### Render Monitoring
- Dashboard: https://dashboard.render.com
- Logs → Deployment and runtime logs
- Metrics → Server performance
- Events → Deployment history

## Rollback Procedure

### Vercel Rollback
1. Go to Vercel Dashboard → Deployments
2. Select previous successful deployment
3. Click "Promote to Production"

### Railway Rollback
1. Go to Railway Dashboard → Deployments
2. Select previous deployment
3. Click "Rollback"

### Render Rollback
1. Go to Render Dashboard → Events
2. Click "Re-deploy" on a previous deployment

## Health Check Endpoints

After deployment, verify services are running:

```bash
# Frontend health (Vercel)
curl https://tensicare.vercel.app

# Backend health (Railway/Render)
curl https://api.tensicare.com/health

# Should return:
# {"status": "ok"}
```

## Troubleshooting

### Deployment Fails in GitHub Actions
1. Check CI/CD logs in GitHub Actions tab
2. Common issues:
   - Missing environment variables
   - Build script errors
   - Type checking failures
   - Linting errors

### Frontend Not Updating
1. Vercel cache: Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
2. Check Vercel deployment status
3. Verify branch push to `main`

### Backend Not Responding
1. Check Railway/Render logs for errors
2. Verify environment variables are set
3. Check database connection
4. Review application logs

### Secret Management
Never commit `.env` files! Use only:
- GitHub Secrets (for GitHub Actions)
- Vercel/Railway/Render dashboards (for deployment environment variables)

## References

- [Vercel Deployment Guide](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [Render Deployment Guide](https://render.com/docs)
- [GitHub Actions Secrets](https://docs.github.com/en/actions/security-guides/encrypted-secrets)
- [CI/CD Workflow File](../workflows/ci.yml)
