# CI/CD Verification Checklist

Use this guide to verify that the GitHub Actions CI/CD pipeline is properly set up and working.

## Phase 1: Initial Setup Verification

### 1.1 Workflow File Exists

```bash
# Verify file exists
ls -la .github/workflows/ci.yml

# Expected output: File should exist and be readable
-rw-r--r-- 1 user group ... .github/workflows/ci.yml
```

**What to check:**
- ✅ File exists at `.github/workflows/ci.yml`
- ✅ File is readable (not corrupted)
- ✅ File contains YAML syntax (not plain text)

### 1.2 Workflow File Syntax

**Check via GitHub UI:**
1. Go to Repository → Actions
2. Should see "CI/CD Pipeline" workflow listed
3. If you see errors, fix YAML syntax

**Check locally:**
```bash
# Validate YAML syntax
npm install -g yamllint  # Install if needed
yamllint .github/workflows/ci.yml

# Or use online validator: https://www.yamllint.com
```

### 1.3 GitHub Actions Enabled

1. Go to Repository → Settings
2. Navigate to "Actions" → "General"
3. Verify "Actions permissions" is set to:
   - ✅ "Allow all actions and reusable workflows"
   - OR
   - ✅ "Allow select actions and reusable workflows" (less restrictive)
4. Click Save if changed

## Phase 2: Trigger Verification

### 2.1 Test Push Trigger

```bash
# 1. Create a test branch
git checkout -b test/ci-verification

# 2. Make a small change
echo "# CI Test" >> README.md

# 3. Commit and push
git add README.md
git commit -m "test: verify CI pipeline"
git push origin test/ci-verification

# 4. Check GitHub Actions
# Go to Repository → Actions
# You should see workflow running in 1-2 seconds
```

**Expected:**
- ✅ Workflow starts immediately after push
- ✅ Shows "In progress" for 3-5 minutes
- ✅ All jobs listed: lint-and-build, test, security-check, status-check

### 2.2 Test Pull Request Trigger

```bash
# 1. Create PR from test branch
# Go to GitHub → Pull Requests → New Pull Request
# Select: test/ci-verification → main

# 2. Wait for workflow to run
# GitHub Actions should trigger automatically within 10 seconds

# 3. Check PR status
# Should show: "Checks are running" then "All checks passed"
```

**Expected:**
- ✅ Workflow triggers for PR
- ✅ Shows status checks on PR page
- ✅ All checks pass (since we didn't make real changes)

## Phase 3: Check Details Verification

### 3.1 Verify ESLint Check

**What it does:**
- Runs `npm run lint` on frontend
- Runs `npm run lint` on backend (if exists)

**Check:**
1. Go to Actions → test CI verification workflow
2. Click "lint-and-build" job
3. Find step "Run ESLint (Frontend)"
4. Should see output like:
   ```
   ✓ 123 files checked
   ✓ No linting issues found
   ```

### 3.2 Verify TypeScript Type Check

**What it does:**
- Runs `npx tsc --noEmit` on frontend
- Runs `npx tsc --noEmit` on backend (if exists)

**Check:**
1. In same workflow run
2. Find step "Run TypeScript type check (Frontend)"
3. Should see:
   ```
   ✓ 456 files checked
   ✓ No type errors found
   ```

### 3.3 Verify Build Check

**What it does:**
- Runs `npm run build` on frontend
- Runs `npm run build` on backend (if exists)

**Check:**
1. In same workflow run
2. Find step "Build frontend"
3. Should see:
   ```
   ✓ Build complete
   ✓ Artifacts generated in dist/
   ```

### 3.4 Verify Security Check

**What it does:**
- Runs `npm audit` for dependencies
- Checks for committed .env files

**Check:**
1. Find "security-check" job in workflow run
2. Steps should show:
   ```
   ✓ No .env files committed
   ✓ Audit complete (warnings OK)
   ```

## Phase 4: Deployment Verification

### 4.1 Verify Deployment Job

**Check:**
1. In Actions, look for workflow run on main branch
2. Should show "deploy-trigger" job
3. Output should show:
   ```
   ✓ CI passed - deployment ready
   ✓ Frontend: Vercel will auto-deploy on push to main
   ✓ Backend: Configure Railway/Render webhook
   ```

### 4.2 Verify Vercel Integration

**Setup check:**
1. Go to Vercel.com
2. Find your project
3. Go to Settings → Git
4. Verify GitHub is connected
5. Verify "main" branch is selected

**Test:**
```bash
# 1. Make a change to frontend
cd tensicare-frontend
echo "<!-- Test comment -->" >> public/index.html

# 2. Push to main
git add .
git commit -m "test: verify Vercel deployment"
git push origin main

# 3. Watch Vercel
# Vercel.com → Deployments → Should show new deployment
# Wait 2-5 minutes for build to complete
```

**Expected:**
- ✅ New deployment appears in Vercel
- ✅ Build succeeds
- ✅ Deployment URL updates
- ✅ Website reflects new changes

### 4.3 Verify Railway/Render Integration

**Setup check:**
1. Go to Railway.app or Render.com
2. Find your backend project
3. Go to Settings → Integrations
4. Verify GitHub is connected

**Test:**
```bash
# 1. Make a change to backend (if exists)
cd tensicare-backend
echo "// Test comment" >> src/index.ts

# 2. Push to main
git add .
git commit -m "test: verify Railway/Render deployment"
git push origin main

# 3. Watch Railway/Render dashboard
# Should show new deployment
```

**Expected:**
- ✅ New deployment appears on dashboard
- ✅ Build succeeds
- ✅ Service status shows "Live"

## Phase 5: Failure Scenario Testing

### 5.1 Test ESLint Failure

```bash
# 1. Create test branch
git checkout -b test/lint-failure

# 2. Create a file with linting issue
cat > tensicare-frontend/src/test.ts << 'EOF'
console.log("test")  // Missing semicolon and console.log
EOF

# 3. Push and check
git add .
git commit -m "test: intentional lint error"
git push origin test/lint-failure

# 4. Go to Actions
# Workflow should FAIL on "Run ESLint" step
# Error message should show the issue
```

**Expected:**
- ✅ Workflow fails
- ✅ Error message shows: "Unexpected console statement"
- ✅ PR is blocked from merge

**Fix:**
```bash
# Remove the file
rm tensicare-frontend/src/test.ts
git add .
git commit -m "fix: remove test file"
git push origin test/lint-failure

# Workflow should now pass
```

### 5.2 Test Build Failure

```bash
# 1. Create test branch
git checkout -b test/build-failure

# 2. Create a syntax error
cat > tensicare-frontend/src/broken.tsx << 'EOF'
export function Broken() {
  return <div>Missing closing bracket
}
EOF

# 3. Push and check
git add .
git commit -m "test: intentional build error"
git push origin test/build-failure

# 4. Go to Actions
# Workflow should FAIL on "Build frontend" step
```

**Expected:**
- ✅ Workflow fails on build step
- ✅ Error shows syntax error
- ✅ PR blocked from merge

## Phase 6: Branch Protection Verification

### 6.1 Verify Branch Protection Rules

1. Go to Repository → Settings → Branches
2. Verify branch rule exists for "main"
3. Check these settings:
   - ✅ "Require a pull request before merging"
   - ✅ "Require status checks to pass before merging"
   - ✅ "lint-and-build" is required
   - ✅ "security-check" is required
   - ✅ "status-check" is required

### 6.2 Test Branch Protection

```bash
# 1. Create a test PR with failing checks
git checkout -b test/failing-checks

# 2. Create intentional error
echo "console.log('error')" > tensicare-frontend/src/test.ts

# 3. Push and create PR
git add .
git commit -m "test: intentional error"
git push origin test/failing-checks

# 4. Create PR on GitHub
# Go to Pull Requests → New Pull Request
# Select: test/failing-checks → main

# 5. Wait for checks (3-5 min)
# PR should show: "Some checks are still pending"
# Then: "All checks have failed"

# 6. Try to merge
# GitHub should show: "Merging is blocked"
# Reason: "Required status checks must pass"
```

**Expected:**
- ✅ Checks run automatically
- ✅ Checks fail because of linting error
- ✅ Merge button is disabled
- ✅ Error message explains why

## Phase 7: Documentation Verification

### 7.1 Verify Documentation Files

```bash
# Check all documentation files exist
ls -la .github/

# Should show:
# README.md ✓
# CI_CD_GUIDE.md ✓
# QUICK_REFERENCE.md ✓
# DEPLOYMENT.md ✓
# BRANCH_PROTECTION.md ✓
# TROUBLESHOOTING.md ✓
# workflows/ci.yml ✓
```

### 7.2 Verify Documentation Quality

1. Open each document in GitHub
2. Check:
   - ✅ Markdown formatting is correct
   - ✅ All links work
   - ✅ Code examples are properly formatted
   - ✅ Instructions are clear

## Phase 8: Final Integration Test

### 8.1 Full End-to-End Test

```bash
# 1. Clean up test branches
git branch -D test/ci-verification test/lint-failure test/build-failure test/failing-checks 2>/dev/null

# 2. Create a real feature branch
git checkout -b feature/final-ci-test

# 3. Make a real improvement (not breaking)
# Example: Update README with deployment info
echo "
## Deployment

Automatic deployment via GitHub Actions CI/CD pipeline.
" >> README.md

# 4. Run local checks
npm run lint:fix
npx tsc --noEmit
npm run build

# 5. Push and create PR
git add README.md
git commit -m "docs: add deployment info"
git push origin feature/final-ci-test

# 6. Create PR on GitHub

# 7. Wait for checks (3-5 min)
# All checks should PASS ✓

# 8. Merge PR
# Click "Merge pull request"

# 9. Watch deployment (5-10 min)
# Vercel should auto-deploy
# Check: https://vercel.app should be updated
```

**Expected:**
- ✅ Checks pass on PR
- ✅ Merge succeeds
- ✅ Deployment starts automatically
- ✅ Production updated within 5 minutes

## Troubleshooting Common Issues

### "Workflow not showing in Actions"

**Solution:**
1. Verify .github/workflows/ci.yml exists
2. Check file has valid YAML syntax
3. Wait 30 seconds and refresh page
4. Commit a change to trigger workflow

### "Checks not running on PR"

**Solution:**
1. Verify GitHub Actions enabled in Settings
2. Verify branch protection rule exists
3. Wait 10+ seconds for GitHub to trigger
4. Try creating new PR

### "Merge blocked but all checks passed"

**Solution:**
1. Refresh PR page (F5)
2. Verify branch is up to date with main
3. Verify branch protection rule is correct
4. Try pushing empty commit: `git commit --allow-empty -m "Trigger checks"`

## Success Checklist

- [ ] Workflow file exists at .github/workflows/ci.yml
- [ ] Workflow runs on push/PR events
- [ ] ESLint checks run
- [ ] TypeScript type checking runs
- [ ] Build succeeds
- [ ] Security checks run
- [ ] Status summary job completes
- [ ] PR shows all checks passed/failed
- [ ] Merge is blocked when checks fail
- [ ] Merge is allowed when checks pass
- [ ] Deployment triggers on main push
- [ ] Vercel deployment works
- [ ] Railway/Render deployment works (if backend exists)
- [ ] All documentation files exist
- [ ] Branch protection rules configured

## Final Verification Command

Run this to verify everything is working:

```bash
# Quick test workflow
1. git status                     # Verify clean working directory
2. npm run lint                   # Local lint check
3. npx tsc --noEmit              # Local type check
4. npm run build                 # Local build test
5. git checkout -b feature/verify
6. touch .test-file && git add . && git commit -m "test: CI verification"
7. git push origin feature/verify
8. Create PR on GitHub
9. Wait 5 minutes for checks
10. Verify all checks pass ✓
```

## Sign-Off

Once all verifications pass:

- [ ] Developer signs off: CI/CD pipeline working locally
- [ ] DevOps signs off: Vercel/Railway/Render deployments working
- [ ] QA signs off: Production deployment verified
- [ ] PM signs off: Pipeline ready for team use

---

**CI/CD Pipeline Verification Complete!**

The GitHub Actions CI/CD pipeline is now fully set up and ready for use by the development team.

For questions or issues, refer to:
- [CI_CD_GUIDE.md](CI_CD_GUIDE.md) - Complete guide
- [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Debug guide
- [QUICK_REFERENCE.md](QUICK_REFERENCE.md) - Quick lookup
