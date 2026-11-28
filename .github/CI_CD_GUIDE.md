# CI/CD Pipeline Guide

Complete guide for the TensiCare Platform's Continuous Integration and Continuous Deployment setup.

## Table of Contents

1. [Overview](#overview)
2. [Workflow Stages](#workflow-stages)
3. [Local Development](#local-development)
4. [Pull Request Process](#pull-request-process)
5. [Deployment Process](#deployment-process)
6. [Monitoring & Troubleshooting](#monitoring--troubleshooting)
7. [Common Issues](#common-issues)

## Overview

The CI/CD pipeline automatically:
- **Validates code quality** via linting and type checking
- **Builds both frontend and backend**
- **Runs security checks** and dependency audits
- **Executes tests** (when configured)
- **Deploys to production** on successful main branch push

### Pipeline Architecture

```
GitHub Repository
    ↓
GitHub Actions Workflow (ci.yml)
├── Job 1: Lint & Build
│   ├── Frontend: ESLint + TypeScript + Vite build
│   └── Backend: ESLint + TypeScript + Build
├── Job 2: Tests
│   ├── Frontend: Unit tests
│   └── Backend: Unit tests
├── Job 3: Security Checks
│   ├── Dependency audit (npm audit)
│   └── File security (.env check)
├── Job 4: Status Summary
│   └── Report overall status
└── Job 5: Deployment Trigger (main only)
    ├── Vercel (frontend)
    └── Railway/Render (backend)
```

## Workflow Stages

### Stage 1: Lint, Type Check & Build

**Runs on:** Every push and pull request

**What it does:**
1. Checks out code
2. Sets up Node.js environment
3. Installs frontend dependencies
4. Runs ESLint on frontend code
5. Runs TypeScript compiler for type validation
6. Builds frontend with Vite
7. Repeats steps 3-6 for backend (if exists)

**Success criteria:**
- ✓ No ESLint errors (warnings allowed)
- ✓ No TypeScript compilation errors
- ✓ Build artifact generated successfully

**Failure behavior:**
- Prevents PR merge
- Sends failure notification
- Displays error details in GitHub Actions logs

### Stage 2: Run Tests

**Runs on:** Every push and pull request

**What it does:**
1. Installs dependencies
2. Runs frontend test suite
3. Runs backend test suite (if exists)

**Success criteria:**
- ✓ All tests pass
- ✓ Code coverage meets minimum threshold (configurable)

**Note:** Tests are non-blocking in current setup (continue-on-error: true). To make them blocking, set `continue-on-error: false`.

### Stage 3: Security & Dependency Check

**Runs on:** Every push and pull request

**What it does:**
1. Runs `npm audit` on frontend dependencies
2. Runs `npm audit` on backend dependencies
3. Verifies no `.env` files are committed
4. Checks for hardcoded secrets

**Success criteria:**
- ✓ No `.env` files in repo
- ✓ No critical vulnerabilities (warnings allowed)

**Non-blocking:** Security checks won't block PR merge (can be configured to block).

### Stage 4: Status Summary

**Runs on:** Every push and pull request (after all previous jobs)

**What it does:**
1. Checks if all required jobs passed
2. Posts success comment on PR (if applicable)
3. Reports overall CI status

**Output:** 
- ✅ All CI checks passed!
- ❌ CI checks failed (with details)

### Stage 5: Deployment Trigger

**Runs on:** Push to main branch ONLY

**What it does:**
1. Triggers frontend deployment to Vercel
2. Triggers backend deployment to Railway/Render
3. Verifies deployment readiness

**Note:** Actual deployment is handled by Vercel, Railway, or Render webhooks.

## Local Development

### Before Pushing Code

```bash
# 1. Update dependencies
npm install

# 2. Run linter
npm run lint

# 3. Fix linting issues
npm run lint:fix

# 4. Run type checking
npx tsc --noEmit

# 5. Run tests locally
npm run test

# 6. Build locally
npm run build

# 7. If all pass, commit and push
git add .
git commit -m "feature: description"
git push origin feature-branch
```

### Common Local Commands

```bash
# Frontend
cd tensicare-frontend

# Check for linting issues
npm run lint

# Fix linting issues automatically
npm run lint:fix

# Type check
npx tsc --noEmit

# Build
npm run build

# Run dev server
npm run dev

# Run tests
npm run test

# Format code
npm run format
```

```bash
# Backend
cd tensicare-backend

# Check for linting issues
npm run lint

# Fix linting issues automatically
npm run lint:fix

# Type check
npx tsc --noEmit

# Build
npm run build

# Run dev server
npm run dev

# Run tests
npm run test
```

## Pull Request Process

### Creating a Pull Request

1. **Create feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes and test locally**
   ```bash
   npm run lint:fix
   npx tsc --noEmit
   npm run test
   npm run build
   ```

3. **Commit changes**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   ```

4. **Push to GitHub**
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Open PR on GitHub**
   - Go to repository → Pull Requests
   - Click "New Pull Request"
   - Select your branch
   - Fill in description
   - Click "Create Pull Request"

### PR Checks

After creating PR, GitHub Actions will automatically:

1. **Run lint checks** (3-5 minutes)
   - ESLint validation
   - TypeScript type checking
   - Build verification

2. **Run tests** (2-5 minutes)
   - Unit tests
   - Integration tests (if configured)

3. **Run security checks** (1-2 minutes)
   - Dependency audit
   - Secret verification

4. **Post status**
   - ✅ All checks passed - Ready for merge
   - ❌ Checks failed - Review logs and fix

### Reviewing PR Status

```
On PR page, you'll see:

Checks (4/4 passing) ✅
├── lint-and-build ✅
├── test ✅
├── security-check ✅
└── status-check ✅

All checks have passed ✅
This branch has no conflicts with the base branch
```

### Merge Requirements

Before merge is allowed:
- ✅ All status checks pass
- ✅ At least 1 approval (if configured)
- ✅ No conflicts with main branch
- ✅ Branch is up to date with main

### Fixing Failed Checks

If checks fail:

1. **ESLint errors**
   ```bash
   npm run lint:fix
   git add .
   git commit -m "fix: resolve linting issues"
   git push origin feature-branch
   ```

2. **TypeScript errors**
   - Fix type issues in code
   - Run `npx tsc --noEmit` to verify
   - Commit and push

3. **Build errors**
   - Review build logs in GitHub Actions
   - Fix compilation errors
   - Run `npm run build` locally to verify
   - Commit and push

4. **Test failures**
   - Run `npm run test` locally
   - Debug and fix failing tests
   - Commit and push

## Deployment Process

### Automatic Deployment (Push to Main)

When you push to `main` branch:

1. **GitHub Actions runs CI pipeline**
   - If any check fails → Deployment blocked
   - If all checks pass → Proceed to deployment

2. **Frontend deployment (Vercel)**
   - Vercel webhook triggered
   - Frontend code built and deployed
   - New version live at: https://tensicare.vercel.app

3. **Backend deployment (Railway/Render)**
   - Railway/Render webhook triggered
   - Backend code built and deployed
   - New version live at: https://api.tensicare.com

4. **Verification**
   - Check frontend: https://tensicare.vercel.app
   - Check backend: https://api.tensicare.com/health
   - Both should respond successfully

### Deployment Workflow

```
Push to main
    ↓
GitHub Actions CI/CD
├── Lint ✓
├── Build ✓
├── Type Check ✓
├── Tests ✓
└── Security ✓
    ↓
If all pass → Deployment Stage
├── Vercel webhook → Frontend deploy
├── Railway/Render webhook → Backend deploy
└── Verify endpoints responding
    ↓
Production Live ✅
```

### Checking Deployment Status

**Vercel Dashboard:**
- Go to: https://vercel.com/dashboard
- View deployments, logs, and rollback options

**Railway Dashboard:**
- Go to: https://railway.app
- View deployments, logs, and service status

**GitHub Actions:**
- Go to: Repository → Actions
- View workflow run details and logs

## Monitoring & Troubleshooting

### Viewing Workflow Runs

1. Go to: Repository → Actions tab
2. Click on workflow run to see details
3. Click on specific job to see logs
4. Search logs for errors or warnings

### Common Log Messages

**Success:**
```
✅ All CI checks passed!
✓ Lint checks
✓ Build validation
✓ Type checking
Ready for merge!
```

**Lint Error:**
```
❌ ESLint checks failed
  error: Unexpected console statement (no-console)
  at src/components/Button.tsx:42:5
Run: npm run lint:fix
```

**Build Error:**
```
❌ Build failed
  error: Cannot find module '@/components'
Review tsconfig.json and vite.config.ts
```

**Type Error:**
```
❌ TypeScript type check failed
  error: Type 'string' is not assignable to type 'number'
  at src/api.ts:15:10
```

### Rerunning Workflows

If you need to re-run failed checks:

1. Go to GitHub Actions
2. Select the failed workflow run
3. Click "Re-run failed jobs"
4. Wait for it to complete

Or trigger manually:

```bash
# Empty commit to trigger CI
git commit --allow-empty -m "Trigger CI"
git push origin main
```

## Common Issues

### Issue: Workflow not running

**Cause:** Workflow file not in correct location

**Solution:**
```bash
# File should be at: .github/workflows/ci.yml
# If missing, create it with the provided content
```

### Issue: "npm: command not found"

**Cause:** Node.js not installed

**Solution:**
- Workflow automatically sets up Node.js via actions/setup-node@v4
- If running locally, install Node.js from: https://nodejs.org

### Issue: ESLint fails with "Missing semicolon"

**Solution:**
```bash
npm run lint:fix  # Automatically fixes most issues
# Then commit and push
```

### Issue: TypeScript error "Cannot find module"

**Cause:** Path alias misconfiguration

**Solution:**
- Check `vite.config.ts` for path aliases
- Check `tsconfig.json` for paths configuration
- Example:
  ```json
  "paths": {
    "@/*": ["src/*"]
  }
  ```

### Issue: Build fails with "VITE_API_URL is not defined"

**Cause:** Environment variables not set

**Solution:**
1. Create `.env.local` file:
   ```
   VITE_API_URL=http://localhost:3000
   ```
2. Build will now pass

### Issue: Deployment doesn't happen after main push

**Cause:** 
- CI checks didn't pass
- Deployment webhook not configured
- Vercel/Railway not connected

**Solution:**
1. Check GitHub Actions logs for failures
2. Verify Vercel/Railway webhook is set up
3. Test deployment manually via Vercel dashboard

### Issue: ".env file found in repo"

**Solution:**
```bash
# Remove from git
git rm --cached .env
git rm --cached .env.local

# Add to .gitignore
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore

# Commit
git add .gitignore
git commit -m "Remove .env files from repo"
git push
```

## Best Practices

1. ✅ **Always run lint and build locally before pushing**
   ```bash
   npm run lint:fix && npm run build
   ```

2. ✅ **Use meaningful commit messages**
   ```bash
   git commit -m "feat: add user authentication"
   ```

3. ✅ **Keep branches up to date with main**
   ```bash
   git fetch origin
   git rebase origin/main
   ```

4. ✅ **Never commit secrets**
   - Use `.env.example` as template
   - Add `.env` to `.gitignore`

5. ✅ **Review GitHub Actions logs on failure**
   - Don't guess - read the error message
   - Google the specific error for solutions

6. ✅ **Test locally before creating PR**
   - Run full workflow locally
   - Catch issues early

7. ✅ **Keep dependencies updated**
   - Run `npm audit` regularly
   - Update packages: `npm update`

## References

- [.github/workflows/ci.yml](workflows/ci.yml) - Workflow definition
- [BRANCH_PROTECTION.md](BRANCH_PROTECTION.md) - Branch protection rules
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment configuration
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [ESLint Documentation](https://eslint.org/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

---

**Last Updated:** 2024
**TensiCare Platform CI/CD Guide**
