# CI/CD Troubleshooting Guide

This guide helps you debug and fix common CI/CD pipeline issues.

## Workflow Not Running

### Problem: Push to main but no GitHub Actions workflow started

**Possible Causes:**
1. Workflow file not in correct location
2. Workflow file has syntax errors
3. Branch not configured in workflow
4. GitHub Actions not enabled

**Solutions:**

1. **Verify file location:**
   ```
   ✓ Correct: .github/workflows/ci.yml
   ✗ Wrong: .github/ci.yml
   ✗ Wrong: workflows/ci.yml
   ```

2. **Check workflow syntax:**
   - Go to Repository → Actions
   - If workflow is red/error, click it to see syntax issues
   - Review the error message in GitHub UI

3. **Verify branch configuration:**
   - Open `.github/workflows/ci.yml`
   - Check `on:` section has your branches:
     ```yaml
     on:
       push:
         branches: [main, develop]
       pull_request:
         branches: [main, develop]
     ```

4. **Enable GitHub Actions:**
   - Go to Repository → Settings → Actions → General
   - Select "Allow all actions and reusable workflows"

## Build Failures

### ESLint Errors

**Problem:** "ESLint checks failed" in GitHub Actions

**Solution:**
```bash
# 1. Install dependencies
npm install

# 2. Check what's wrong
npm run lint

# 3. Auto-fix most issues
npm run lint:fix

# 4. Commit and push
git add .
git commit -m "fix: resolve linting issues"
git push origin feature-branch
```

**Common ESLint Issues:**
```
❌ Unexpected console statement
   Fix: Remove console.log() or add // eslint-disable-next-line

❌ Unused variable
   Fix: Delete variable or use it

❌ Missing semicolon
   Fix: Run npm run lint:fix (auto-fixes)

❌ Line too long
   Fix: Break into multiple lines or adjust .eslintrc
```

### TypeScript Errors

**Problem:** "TypeScript type check failed"

**Solution:**
```bash
# 1. Check TypeScript errors locally
npx tsc --noEmit

# 2. Review error messages carefully
# Example: Type 'string' is not assignable to type 'number'

# 3. Fix type issues:
#    - Add type annotations
#    - Change variable type
#    - Use type casting (if appropriate)

# 4. Verify fix
npx tsc --noEmit

# 5. Commit and push
git add .
git commit -m "fix: resolve TypeScript errors"
git push origin feature-branch
```

**Common TypeScript Issues:**
```
❌ Type 'X' is not assignable to type 'Y'
   Fix: Ensure variable type matches expected type
   
❌ Cannot find name 'X'
   Fix: Check import/spelling

❌ Property 'X' does not exist on type 'Y'
   Fix: Check object structure or add type definition

❌ Expected Y parameter but got X
   Fix: Check function arguments
```

### Build Compilation Errors

**Problem:** "Build failed" - Vite compilation errors

**Solution:**
```bash
# 1. Check build output locally
npm run build

# 2. Review error message
# Common: "Module not found", "Invalid syntax", "Unexpected token"

# 3. Common fixes:
# - Missing import
# - Typo in file name
# - Syntax error (missing bracket, comma, etc)

# 4. Verify fix
npm run build

# 5. Commit and push
git add .
git commit -m "fix: resolve build compilation error"
git push origin feature-branch
```

**Build Error Examples:**
```
❌ Cannot find module '@/components/Button'
   Fix: Check path alias in vite.config.ts
        Verify file exists at that location
        
❌ [entry client failed]: SyntaxError: Unexpected token
   Fix: Check for syntax errors (missing brackets, semicolons, etc)
        Run prettier: npm run format
        
❌ Unexpected token 'export'
   Fix: Check you're not using ES6 exports in wrong context
        Ensure .js files have proper extension (.jsx, .ts, .tsx)
```

## Dependency Issues

### "Module not found" After npm install

**Problem:** GitHub Actions fails with "Cannot find module X"

**Solution:**
```bash
# 1. Clear everything and reinstall
rm -rf node_modules package-lock.json
npm install

# 2. Verify build works
npm run build

# 3. If still failing, check package.json
# - Is the dependency listed in dependencies?
# - Correct spelling/version?

# 4. If package.json missing dependency:
npm install package-name --save

# 5. Commit and push
git add package.json package-lock.json
git commit -m "fix: add missing dependency"
git push origin feature-branch
```

### npm audit Failures

**Problem:** "npm audit" fails with vulnerabilities

**Solutions:**

1. **High/Critical vulnerabilities:**
   ```bash
   # Update vulnerable packages
   npm update vulnerable-package
   
   # Or install specific version
   npm install vulnerable-package@latest
   
   # Verify fix
   npm audit
   
   # Commit
   git add package-lock.json
   git commit -m "fix: update vulnerable dependencies"
   git push origin feature-branch
   ```

2. **For non-fixable vulnerabilities:**
   - Review the vulnerability details
   - Assess if it affects your app
   - In workflow, audit is non-blocking so it won't fail the build

## Deployment Issues

### Vercel Deployment Not Happening

**Problem:** Push to main, but frontend not deploying

**Checklist:**
1. GitHub Actions CI passed? (Check Actions tab)
2. Vercel connected to GitHub? (Check Vercel dashboard)
3. Correct repository connected? (Vercel → Project Settings)
4. Correct branch selected? (Vercel → Git settings, should be main)
5. Build command correct? (Vercel shows "npm run build")

**Solution:**
```bash
# 1. Check GitHub Actions passed
# Repository → Actions → Recent workflow runs

# 2. If passed, check Vercel dashboard
# - Go to https://vercel.com/dashboard
# - Select project
# - Check if deployment is running/completed
# - If not, click "Redeploy" manually

# 3. If still not working:
# - In Vercel, go to Settings → Git
# - Disconnect and reconnect GitHub
# - Try pushing again
```

### Railway/Render Deployment Not Happening

**Problem:** Backend not deploying after push to main

**Solutions:**

1. **Verify webhook configured:**
   ```bash
   # In Railway/Render dashboard:
   # Settings → Integrations → GitHub
   # Verify webhook is connected
   ```

2. **Manual trigger:**
   ```bash
   # Create empty commit to trigger CI
   git commit --allow-empty -m "Trigger deployment"
   git push origin main
   ```

3. **Check deployment logs:**
   - Railway: Dashboard → Deployments → View logs
   - Render: Dashboard → Events → View details

## Secret & Environment Issues

### "VITE_API_URL is not defined"

**Problem:** Build fails because environment variable not found

**Solution:**
```bash
# 1. Create .env.local file (don't commit!)
cp .env.example .env.local

# 2. Edit .env.local and add:
VITE_API_URL=http://localhost:3000

# 3. Build should now work
npm run build

# 4. Verify .env.local is in .gitignore
# Check .gitignore contains:
# .env
# .env.local
# .env.*.local

# 5. If not in .gitignore, add it:
echo ".env.local" >> .gitignore
git add .gitignore
git commit -m "chore: ignore .env.local"
git push origin feature-branch
```

### ".env file found in repo" Error

**Problem:** GitHub Actions fails because .env file was committed

**Solution:**
```bash
# 1. Remove from git history
git rm --cached .env
git rm --cached .env.local

# 2. Update .gitignore
echo ".env" >> .gitignore
echo ".env.local" >> .gitignore

# 3. Commit changes
git add .gitignore
git commit -m "chore: remove .env files, add to .gitignore"
git push origin feature-branch

# 4. If file is in history, consider:
# - Clean history (dangerous - only if necessary)
# - Rotate secrets (best practice)
```

### Secrets Not Available in Workflow

**Problem:** Deployment fails with "SUPABASE_KEY undefined"

**Solution:**
1. Go to Repository → Settings → Secrets and variables → Actions
2. Add required secret:
   ```
   Name: SUPABASE_KEY
   Value: [paste your key]
   ```
3. Use in workflow:
   ```yaml
   env:
     SUPABASE_KEY: ${{ secrets.SUPABASE_KEY }}
   ```

## Status Check Issues

### "PR is blocked - checks required"

**Problem:** PR won't merge because status checks haven't passed

**Solution:**
```bash
# Wait for GitHub Actions to complete
# This takes 3-5 minutes

# Check status:
# Repository → Actions → Recent runs

# If timeout (>10 min):
# - Click on workflow run
# - Scroll to failed job
# - Review error logs
# - Fix issue locally
# - Commit and push

# To trigger re-run:
# GitHub Actions → Select failed run → "Re-run failed jobs"
```

### "Status check skipped"

**Problem:** Some status checks are marked as "skipped"

**Possible Causes:**
1. Conditional steps (if: statements) not met
2. Backend doesn't exist - backend checks skip
3. Test command not configured

**Solutions:**
1. **Check workflow logic:**
   - Open `.github/workflows/ci.yml`
   - Look for `if:` conditions
   - Verify conditions are correct

2. **If backend missing:**
   - Workflow automatically skips backend checks
   - This is normal and OK

3. **If tests skipped:**
   - Verify package.json has test script: `"test": "vitest"`
   - If not, tests will be skipped

## Workflow Restart Issues

### How to Re-run Failed Workflow

**Option 1: GitHub UI**
1. Go to Repository → Actions
2. Find the failed workflow run
3. Click "Re-run failed jobs"
4. Wait for it to complete

**Option 2: Empty commit trigger**
```bash
git commit --allow-empty -m "Trigger CI"
git push origin feature-branch
```

**Option 3: GitHub CLI**
```bash
# Install GitHub CLI: https://cli.github.com
gh workflow run ci.yml

# Or re-run specific run:
gh run rerun [run-id]
```

## Debug Techniques

### View Full Workflow Logs

1. Go to Repository → Actions
2. Click on workflow run
3. Click on specific job (e.g., "lint-and-build")
4. Expand failed step to see logs
5. Search for error keywords

### Local Testing Before Push

```bash
# Test what GitHub Actions will run:

# 1. Install act (GitHub Actions runner)
# macOS: brew install act
# Linux: curl -s https://get.getact.dev | bash
# Windows: choco install act-cli

# 2. Run workflow locally
act                      # Run all jobs
act -j lint-and-build    # Run specific job
act -j lint-and-build -v # Verbose output

# 3. Run specific steps
npm run lint
npx tsc --noEmit
npm run build
```

### Common Log Search Terms

```
Search GitHub Actions logs for these keywords:

"error:" - Shows compilation errors
"warning:" - Shows warnings (usually non-critical)
"failed" - Shows failures
"FAIL" - Test failures
"Cannot find" - Module not found
"Type.*is not assignable" - Type errors
"SyntaxError" - Syntax errors
```

## Still Having Issues?

### Checklist Before Asking for Help

- [ ] Read error message carefully
- [ ] Tried running locally? (npm run lint, npm run build)
- [ ] Checked GitHub Actions logs?
- [ ] Searched troubleshooting guide?
- [ ] Tried: npm ci && npm run build
- [ ] Tried: git fetch origin && git rebase origin/main
- [ ] Tried: Empty commit to trigger re-run

### How to Get Help

1. **Provide context:**
   - What were you trying to do?
   - What error did you get?
   - Full error message/logs?

2. **Share logs:**
   - GitHub Actions logs (Repository → Actions)
   - Local terminal output
   - .env configuration (without secrets!)

3. **What NOT to share:**
   - API keys
   - Passwords
   - Private keys
   - Secrets

## Prevention Tips

1. ✅ **Always test locally before pushing**
   ```bash
   npm run lint:fix && npm run build && npm run test
   ```

2. ✅ **Keep dependencies updated**
   ```bash
   npm update  # Update packages
   npm audit   # Check for vulnerabilities
   ```

3. ✅ **Never commit secrets**
   - Use .env.example as template
   - Add .env to .gitignore

4. ✅ **Review before merge**
   - Read error messages carefully
   - Check GitHub Actions logs
   - Don't bypass status checks

5. ✅ **Ask for help early**
   - Don't wait for 5+ failed attempts
   - Team is here to help

---

**Last Updated:** 2024
**TensiCare Platform CI/CD Troubleshooting**
