# GitHub Configuration & CI/CD Pipeline

This directory contains all GitHub-related configuration files for the TensiCare Platform, including the CI/CD pipeline definition and documentation.

## Directory Structure

```
.github/
├── workflows/
│   └── ci.yml                 # Main GitHub Actions workflow
├── README.md                  # This file
├── CI_CD_GUIDE.md            # Complete CI/CD guide (START HERE!)
├── QUICK_REFERENCE.md        # Quick commands and status reference
├── DEPLOYMENT.md             # Deployment configuration guide
├── BRANCH_PROTECTION.md      # Branch protection rules setup
└── TROUBLESHOOTING.md        # Debugging and troubleshooting guide
```

## Quick Start

### For Developers

1. **Read First:** [QUICK_REFERENCE.md](QUICK_REFERENCE.md)
   - Common commands
   - Workflow status
   - Deployment timeline

2. **Before Pushing:**
   ```bash
   npm run lint:fix && npm run build
   ```

3. **If checks fail:** [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

### For DevOps/Ops

1. **Read First:** [DEPLOYMENT.md](DEPLOYMENT.md)
   - Vercel setup
   - Railway/Render setup
   - Environment variables

2. **Then:** [BRANCH_PROTECTION.md](BRANCH_PROTECTION.md)
   - Configure branch protection rules
   - Set required status checks

3. **If issues:** [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

### For Project Managers

- **Status dashboard:** [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Deployment timeline section
- **Full guide:** [CI_CD_GUIDE.md](CI_CD_GUIDE.md) - Complete workflow documentation

## What This CI/CD Pipeline Does

### On Every Push & Pull Request

✅ **Code Quality Checks**
- ESLint (code style)
- TypeScript (type checking)
- Build compilation

✅ **Security Checks**
- npm audit (dependency vulnerabilities)
- .env file verification (no secrets leaked)

✅ **Tests** (non-blocking)
- Unit tests
- Integration tests (when configured)

### On Push to Main Branch Only

🚀 **Automatic Deployment**
- Frontend deploys to Vercel
- Backend deploys to Railway/Render
- Status notifications sent

## Key Features

### 1. Lint & Type Safety
- **ESLint** catches code style issues
- **TypeScript** ensures type safety
- Both frontend and backend checked

### 2. Build Validation
- **Vite** builds frontend
- **TypeScript compiler** builds backend
- Prevents broken code from deploying

### 3. Security
- **npm audit** checks for vulnerabilities
- **Secret detection** prevents .env commits
- Safe to merge after checks pass

### 4. Clear Feedback
- ✅ Green check = ready to merge
- ❌ Red X = fix issues before merge
- 📝 Comments on PR with details

### 5. Automatic Deployment
- No manual deployment needed
- Push to main = auto-deploy
- Deployment links in PR comments

## Documentation Map

| Need | Read |
|------|------|
| Quick commands | QUICK_REFERENCE.md |
| New developer setup | CI_CD_GUIDE.md → "Local Development" |
| PR process | CI_CD_GUIDE.md → "Pull Request Process" |
| Fix failed checks | TROUBLESHOOTING.md |
| Deploy setup | DEPLOYMENT.md |
| Branch protection | BRANCH_PROTECTION.md |
| Full workflow details | CI_CD_GUIDE.md |

## Status Badges

Add this to your repository README:

```markdown
![CI/CD Pipeline](https://github.com/YOUR_ORG/tensicare-platform/actions/workflows/ci.yml/badge.svg)
```

## Common Workflows

### Push Code

```
1. Make changes
2. npm run lint:fix && npm run build
3. git commit -m "feature: description"
4. git push origin feature-branch
5. Create PR on GitHub
6. Wait for checks (3-5 min)
7. If passed → Merge ✓
   If failed → Fix → Push again
```

### Deploy to Production

```
1. Merge PR to main
2. GitHub Actions runs CI
3. If all pass → Auto-deploy
4. Vercel + Railway/Render update
5. Production live!
```

## Workflow Jobs

The CI/CD pipeline has 5 main jobs:

| Job | Purpose | Blocks Merge? |
|-----|---------|---------------|
| **lint-and-build** | Code quality & build | ✅ Yes |
| **test** | Run tests | ❌ No (advisory) |
| **security-check** | Vulnerabilities & secrets | ❌ No (advisory) |
| **status-check** | Overall status summary | ✅ Yes |
| **deploy-trigger** | Production deployment | Only on main |

## Environment Setup

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:3000
```

### Backend (.env)
```
NODE_ENV=development
SUPABASE_URL=...
SUPABASE_KEY=...
GEMINI_API_KEY=...
ADMIN_PASSWORD=...
```

**Never commit .env files!** Use `.env.example` as template.

## Deployment URLs

| Environment | Frontend | Backend |
|-------------|----------|---------|
| Development | localhost:5173 | localhost:3000 |
| Production | vercel.app | Railway/Render |

## Troubleshooting

**Q: Workflow not running?**
A: Check if .github/workflows/ci.yml exists. GitHub Actions might be disabled.

**Q: ESLint/TypeScript failing?**
A: Run locally first: `npm run lint:fix && npx tsc --noEmit`

**Q: ".env file found" error?**
A: Never commit .env! Use .env.example instead. Remove with: `git rm --cached .env`

**Q: Deployment not happening?**
A: Check if CI passed in GitHub Actions. Vercel/Railway webhook must be configured.

**More questions?** See [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

## Setup Checklist

- [ ] .github/workflows/ci.yml exists
- [ ] Read CI_CD_GUIDE.md
- [ ] Configure GitHub branch protection rules
- [ ] Connect Vercel to GitHub
- [ ] Connect Railway/Render to GitHub
- [ ] Add environment variables to Vercel/Railway/Render
- [ ] Test by creating a PR

## Files Reference

### workflows/ci.yml
- **Purpose:** GitHub Actions workflow definition
- **Runs:** On push & pull request to main/develop
- **Contains:** 5 jobs (lint, test, security, status, deploy)
- **Edit:** Rarely needed, unless changing workflow behavior

### CI_CD_GUIDE.md
- **Purpose:** Complete CI/CD documentation
- **Audience:** All developers
- **Sections:** Overview, stages, local dev, PR process, deployment, monitoring
- **Length:** Comprehensive (read section-by-section)

### QUICK_REFERENCE.md
- **Purpose:** Quick lookup commands and status
- **Audience:** Developers in a hurry
- **Sections:** Commands, timelines, errors, links
- **Length:** Concise (1-2 page reference)

### DEPLOYMENT.md
- **Purpose:** Setup guides for Vercel, Railway, Render
- **Audience:** DevOps engineers, tech leads
- **Sections:** Prerequisites, setup, environment variables, troubleshooting
- **Contains:** Step-by-step instructions for each platform

### BRANCH_PROTECTION.md
- **Purpose:** GitHub branch protection configuration
- **Audience:** Repository admins
- **Sections:** How to enable, required checks, security
- **Action Items:** Configure in GitHub Settings

### TROUBLESHOOTING.md
- **Purpose:** Debug guide for common issues
- **Audience:** Anyone with failing checks
- **Sections:** Build failures, secrets, deployment issues, debug techniques
- **Contains:** Fixes for 20+ common problems

## Team Responsibilities

| Role | Responsibility |
|------|-----------------|
| Developer | Follow local dev setup, fix failing checks before merge |
| Tech Lead | Manage branch protection rules, configure secrets |
| DevOps | Setup Vercel/Railway, configure webhooks, monitor deployments |
| PM/QA | Monitor deployment status, test production after deploy |

## Support & Help

- **Code quality issues?** Check [TROUBLESHOOTING.md](TROUBLESHOOTING.md) → "Build Failures"
- **Can't deploy?** Check [DEPLOYMENT.md](DEPLOYMENT.md) → "Troubleshooting"
- **GitHub Actions stuck?** Check [CI_CD_GUIDE.md](CI_CD_GUIDE.md) → "Monitoring & Troubleshooting"
- **Still stuck?** Ask team lead for help

## References

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [ESLint Rules](https://eslint.org/docs/rules/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)

---

## Summary

This directory contains everything needed to:
- ✅ Understand the CI/CD pipeline
- ✅ Set up GitHub Actions
- ✅ Configure deployments
- ✅ Fix failing checks
- ✅ Monitor production

**Start with:** [QUICK_REFERENCE.md](QUICK_REFERENCE.md) for immediate commands or [CI_CD_GUIDE.md](CI_CD_GUIDE.md) for complete understanding.

---

**Version:** 1.0  
**Last Updated:** 2024  
**TensiCare Platform CI/CD Configuration**
