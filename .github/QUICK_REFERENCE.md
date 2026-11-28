# CI/CD Quick Reference

## Workflow Status Badge

Add to your README.md:

```markdown
![CI/CD Pipeline](https://github.com/YOUR_ORG/tensicare-platform/actions/workflows/ci.yml/badge.svg)
```

## Common Commands

```bash
# Frontend Quick Setup
cd tensicare-frontend
npm install                    # Install dependencies
npm run dev                    # Start dev server (localhost:5173)
npm run lint:fix              # Fix linting issues
npm run build                 # Build for production
npm run preview               # Preview production build

# Backend Quick Setup
cd tensicare-backend
npm install                    # Install dependencies
npm run dev                    # Start dev server (localhost:3000)
npm run lint:fix              # Fix linting issues
npm run build                 # Build for production

# Before Pushing
npm run lint                   # Check linting
npx tsc --noEmit              # Type check
npm run build                 # Build test
npm run test -- --run         # Run tests (optional)
```

## GitHub Actions Workflow

| Trigger | Frontend | Backend | Tests | Deploy |
|---------|----------|---------|-------|--------|
| Push to main | ✓ | ✓ | ✓ | ✓ |
| Push to develop | ✓ | ✓ | ✓ | ✗ |
| Pull Request | ✓ | ✓ | ✓ | ✗ |

## Deployment Timeline

```
Push to main (12:00 PM)
    ↓
GitHub Actions runs (12:00 - 12:05 PM)
    ├─ Lint check: 1 min
    ├─ Build: 2 min
    ├─ Type check: 1 min
    └─ Security: 1 min
    ↓
If passed → Deploy (12:05 - 12:10 PM)
    ├─ Vercel frontend: 3-5 min
    └─ Railway/Render backend: 2-3 min
    ↓
Live in production (12:10 PM)
```

## Status Checks Required

✅ **lint-and-build**
- Frontend: ESLint, TypeScript, Vite build
- Backend: ESLint, TypeScript, build

✅ **security-check**
- npm audit
- .env file verification

✅ **status-check**
- Overall status summary

## Failure Checklist

If checks fail:

```
❌ ESLint error?
   → Run: npm run lint:fix

❌ TypeScript error?
   → Run: npx tsc --noEmit
   → Fix type issues

❌ Build error?
   → Run: npm run build
   → Check error message in logs
   → Fix and push

❌ .env file committed?
   → Run: git rm --cached .env
   → Add to .gitignore
   → Commit and push

❌ Still failing?
   → Check GitHub Actions logs
   → Google the error message
   → Ask for help
```

## Environment Variables

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:3000
```

### Backend (.env)
```
NODE_ENV=development
SUPABASE_URL=...
SUPABASE_KEY=...
SUPABASE_ADMIN_KEY=...
GEMINI_API_KEY=...
ADMIN_PASSWORD=...
PORT=3000
```

**Never commit .env files!**

## Pull Request Flow

```
1. Create branch
   git checkout -b feature/name

2. Make changes
   
3. Test locally
   npm run lint:fix && npm run build

4. Commit
   git commit -m "feat: description"

5. Push
   git push origin feature/name

6. Create PR on GitHub
   
7. Wait for checks (3-5 minutes)
   
8. If passed → Review & Merge ✓
   If failed → Fix issues → Push again
```

## Branch Protection Rules

- **main**: Requires all checks to pass + 1 approval
- **develop**: Requires all checks to pass

## Deployment URLs

| Service | Environment | URL |
|---------|-------------|-----|
| Frontend | Production | https://tensicare.vercel.app |
| Frontend | Staging | https://tensicare-staging.vercel.app |
| Backend | Production | https://api.tensicare.com |
| Backend | Staging | https://api-staging.tensicare.com |

## Health Check

```bash
# Frontend health
curl https://tensicare.vercel.app

# Backend health
curl https://api.tensicare.com/health

# Should return: {"status": "ok"}
```

## Useful Links

| Resource | Link |
|----------|------|
| GitHub Actions Logs | Repository → Actions → [Workflow name] |
| Vercel Dashboard | https://vercel.com/dashboard |
| Railway Dashboard | https://railway.app |
| Render Dashboard | https://dashboard.render.com |
| CI/CD Full Guide | [CI_CD_GUIDE.md](CI_CD_GUIDE.md) |
| Deployment Guide | [DEPLOYMENT.md](DEPLOYMENT.md) |
| Branch Protection | [BRANCH_PROTECTION.md](BRANCH_PROTECTION.md) |

## Emergency Procedures

### Force rollback (if production broken)

**Vercel:**
1. Go to https://vercel.com/dashboard
2. Deployments → Select previous working version
3. Click "Promote to Production"

**Railway/Render:**
1. Dashboard → Deployments
2. Click "Rollback" on previous deployment

### Bypass branch protection (emergency only)

Contact repository admin - requires explicit approval

### Rerun failed checks

GitHub Actions → Failed workflow → "Re-run failed jobs"

## Tips & Tricks

**Speed up builds locally:**
```bash
npm ci  # Instead of npm install (faster, cleaner)
```

**Check what will be deployed:**
```bash
npm run build  # Test build locally before pushing
```

**Debug GitHub Actions locally:**
```bash
# Install act: https://github.com/nektos/act
act                    # Run all jobs
act -j lint-and-build  # Run specific job
```

**Keep branch up to date:**
```bash
git fetch origin
git rebase origin/main
git push -f origin feature/name
```

## Common Errors & Fixes

```
Error: "Cannot find module '@/components'"
Fix: Check vite.config.ts and tsconfig.json path aliases

Error: "VITE_API_URL is not defined"
Fix: Create .env.local with VITE_API_URL=http://localhost:3000

Error: "Port 3000 already in use"
Fix: Kill process: lsof -ti:3000 | xargs kill -9 (macOS/Linux)
     Or use different port: PORT=3001 npm run dev

Error: "Module not found after npm install"
Fix: Delete node_modules and package-lock.json, then npm install

Error: ".env file found in repo"
Fix: git rm --cached .env && git commit -m "Remove .env"
```

## Weekly Checklist

- [ ] Check GitHub Actions dashboard for failed workflows
- [ ] Review npm audit results for new vulnerabilities
- [ ] Update dependencies if needed: npm update
- [ ] Check deployment dashboards (Vercel, Railway)
- [ ] Test production endpoints: https://tensicare.vercel.app

## Resources

- **CI/CD Workflow**: `.github/workflows/ci.yml`
- **Full Guide**: `.github/CI_CD_GUIDE.md`
- **Deployment**: `.github/DEPLOYMENT.md`
- **Branch Protection**: `.github/BRANCH_PROTECTION.md`

---

**Version:** 1.0  
**Last Updated:** 2024  
**For Help:** Refer to CI_CD_GUIDE.md or contact team
