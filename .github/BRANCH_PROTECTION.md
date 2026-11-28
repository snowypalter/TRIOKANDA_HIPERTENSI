# Branch Protection Rules

This document describes the branch protection configuration for the TensiCare Platform repository.

## Protected Branches

- `main` - Production branch
- `develop` - Development/staging branch

## Required Status Checks

All the following checks MUST pass before a pull request can be merged:

1. **Lint, Type Check & Build** (`lint-and-build`)
   - Frontend ESLint validation
   - Frontend TypeScript type checking
   - Frontend Vite build compilation
   - Backend ESLint validation (if exists)
   - Backend TypeScript type checking (if exists)
   - Backend build compilation (if exists)

2. **Security & Dependency Check** (`security-check`)
   - npm audit for vulnerabilities
   - Verification that no .env files are committed

## GitHub Actions Configuration

### How to Enable Branch Protection Rules

1. Go to Repository Settings → Branches
2. Click "Add rule" or select existing branch rule
3. Configure the following:

```yaml
Branch name pattern: main
  
Required status checks that must pass before merging:
  - lint-and-build
  - test
  - security-check
  - status-check

Additional settings:
  ✓ Require a pull request before merging
  ✓ Require approvals (minimum: 1)
  ✓ Dismiss stale pull request approvals when new commits are pushed
  ✓ Require status checks to pass before merging
  ✓ Require branches to be up to date before merging
  ✓ Restrict who can push to matching branches (optional)
```

### Manual Configuration via GitHub UI

1. Navigate to: Repository → Settings → Branches
2. Add rule for `main`:
   - Pattern: `main`
   - Enable: "Require a pull request before merging"
   - Enable: "Require status checks to pass before merging"
   - Add required check: `lint-and-build`
   - Add required check: `security-check`
   - Add required check: `status-check`

3. Add rule for `develop`:
   - Pattern: `develop`
   - Same settings as above (less strict if preferred)

## CI/CD Workflow Details

### On Push to Main
- Run ESLint linting
- Run TypeScript type checking
- Run build process (Vite for frontend, compile for backend)
- Run security/dependency checks
- Trigger deployment to Vercel (frontend) and Railway/Render (backend)

### On Pull Request
- Run all lint checks
- Run all build validation
- Run tests
- Run security checks
- Block merge until ALL checks pass

### Deployment Triggers

**Automatic Deployment:**
- Frontend: Vercel automatically deploys on push to `main`
- Backend: Configure Railway/Render webhooks for automatic deployment

**Manual Deployment (if needed):**
- Vercel dashboard: Trigger redeploy manually
- Railway/Render dashboard: Trigger deploy manually

## Failure Messages

### Build Failure
```
❌ Build failed
Check the logs for specific errors:
- Frontend: npm run build failed
- Backend: npm run build failed
- TypeScript compilation errors
```

### Lint Failure
```
❌ ESLint checks failed
Fix linting issues:
  npm run lint:fix
```

### Type Check Failure
```
❌ TypeScript type check failed
Review and fix type errors:
  npx tsc --noEmit
```

### Security Failure
```
⚠️ Security check failed
- Do not commit .env files
- Review npm audit results for vulnerabilities
- Use .env.example as template
```

## Success Notifications

When all checks pass, the workflow will:
1. Post a success comment on the PR with ✓ marks
2. Allow the PR to be merged
3. Auto-trigger deployment jobs

## Troubleshooting

### "PR is behind main"
Run:
```bash
git fetch origin
git rebase origin/main
git push -f
```

### Status checks stuck/not running
1. Verify .github/workflows/ci.yml exists
2. Push an empty commit to trigger:
```bash
git commit --allow-empty -m "Trigger CI"
git push origin branch-name
```

### How to bypass checks (emergency only)
Contact repository owner - requires explicit permission to override branch protection.

## Security Considerations

1. ✅ All code is linted before merge
2. ✅ All TypeScript types are validated
3. ✅ Build must succeed before deployment
4. ✅ No .env files can be committed
5. ✅ Dependencies are audited for vulnerabilities
6. ✅ At least one approval required (optional, can be configured)

## References

- [GitHub Branch Protection](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [CI/CD Workflow File](../workflows/ci.yml)
