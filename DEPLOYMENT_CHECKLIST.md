# 🚀 TensiCare Deployment Checklist

## PRE-DEPLOYMENT ✅

- [x] Code committed and pushed to GitHub
- [x] Landing pages created (General, Patient, Admin)
- [x] Tailwind colors configured
- [x] Frontend build tested locally
- [x] Backend environment variables ready
- [x] .vercelignore created
- [x] .railwayignore created
- [x] vercel.json created
- [x] railway.json created

## DEPLOYMENT STEPS

### STEP 1️⃣: DEPLOY FRONTEND TO VERCEL

**What to do:**
1. Go to https://vercel.com/signup
2. Sign up with GitHub
3. Click "Import Project"
4. Select: TRIOKANDA_HIPERTENSI
5. Configure:
   ```
   Project Name: tensicare
   Root Directory: tensicare-frontend/
   Build Command: npm run build
   Output Directory: dist/
   ```
6. Add Environment Variable:
   ```
   VITE_BACKEND_URL = https://tensicare-backend-prod.railway.app
   ```
   (Update after backend deployment)
7. Click DEPLOY
8. Wait 2-5 minutes

**Success Indicators:**
- [ ] Build completes successfully
- [ ] No errors in build logs
- [ ] Deployment preview shows landing pages
- [ ] URL assigned (tensicare.vercel.app or similar)

**Result:**
```
🎉 Frontend URL: https://tensicare.vercel.app
```

---

### STEP 2️⃣: DEPLOY BACKEND TO RAILWAY

**What to do:**
1. Go to https://railway.app/
2. Sign up with GitHub
3. Create New Project → Deploy from GitHub
4. Select: TRIOKANDA_HIPERTENSI
5. Configure:
   ```
   Service: Backend
   Root Directory: tensicare-backend/
   Build Command: npm run build
   Start Command: npm start
   Port: 3000
   ```
6. Add Environment Variables (CRITICAL):
   ```
   PORT=3000
   NODE_ENV=production
   SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
   SUPABASE_KEY=eyJhbGc...
   GEMINI_API_KEY=AIzaSy...
   FRONTEND_URL=https://tensicare.vercel.app
   ```
7. Deploy
8. Wait 5-10 minutes

**Success Indicators:**
- [ ] Build completes successfully
- [ ] No errors in deployment logs
- [ ] Service shows "Active" status
- [ ] URL assigned (tensicare-backend-prod-xxx.railway.app)

**Result:**
```
🎉 Backend URL: https://tensicare-backend-prod-xxx.railway.app
```

---

### STEP 3️⃣: UPDATE FRONTEND ENVIRONMENT

**What to do:**
1. Go to https://vercel.com/dashboard
2. Select: tensicare project
3. Go to: Settings → Environment Variables
4. Update:
   ```
   VITE_BACKEND_URL = https://tensicare-backend-prod-xxx.railway.app
   ```
5. Click "Redeploy" or push code
6. Wait 2-3 minutes

**Success Indicators:**
- [ ] Redeploy completes
- [ ] New URL shows new deployment

---

## TESTING ✅

### Test 1: Frontend Accessibility
```bash
✅ Visit: https://tensicare.vercel.app

Expected:
- Landing page loads
- Smooth scroll works
- All sections visible
- Design looks good
```

### Test 2: Patient Landing
```bash
✅ Visit: https://tensicare.vercel.app/patient

Expected:
- Patient-specific content
- Features visible
- CTA buttons work
- Responsive on mobile
```

### Test 3: Admin Landing
```bash
✅ Visit: https://tensicare.vercel.app/admin

Expected:
- Admin-specific content
- Dashboard preview visible
- Analytics cards show
- Professional layout
```

### Test 4: Backend Health
```bash
✅ Run in terminal:
curl https://tensicare-backend-prod-xxx.railway.app/api/health

Expected Response:
{ "status": "ok" }
```

### Test 5: API Connection
```bash
✅ In browser console:
fetch('https://tensicare-backend-prod-xxx.railway.app/api/health')
  .then(r => r.json())
  .then(d => console.log('✅ Connected:', d))
  .catch(e => console.error('❌ Error:', e))

Expected:
✅ Connected: { "status": "ok" }
```

### Test 6: Research Flow
```bash
✅ Visit: https://tensicare.vercel.app

Expected:
- Click "Get Started" button
- Navigate to Step 1 (Informed Consent)
- Form loads from API
- Can proceed to next steps
- API calls visible in Network tab
```

### Test 7: Chatbot
```bash
✅ In Step 4 (Education):
- Type a question
- Chatbot responds
- Messages appear in chat
- Loading indicator shows
- API calls to backend
```

### Test 8: Mobile Responsiveness
```bash
✅ Open on mobile device or use DevTools
- Menu collapses to hamburger
- Text readable
- Buttons clickable
- Images load
- No horizontal scroll
```

## PRODUCTION VERIFICATION

- [ ] All landing pages load
- [ ] API endpoints responding
- [ ] Database connected (Supabase)
- [ ] Chatbot working (Gemini AI)
- [ ] Mobile responsive
- [ ] No console errors
- [ ] SSL/HTTPS working
- [ ] Performance acceptable

## YOUR LIVE URLS 🎉

After successful deployment:

```
🌐 General Landing
   https://tensicare.vercel.app

👥 Patient Portal
   https://tensicare.vercel.app/patient

🛡️ Admin Portal
   https://tensicare.vercel.app/admin

📋 Research Flow (Step 1)
   https://tensicare.vercel.app/research/step-1

🔧 Backend API
   https://tensicare-backend-prod-xxx.railway.app

💾 API Health Check
   https://tensicare-backend-prod-xxx.railway.app/api/health
```

## ENVIRONMENT VARIABLES USED

### Vercel (Frontend)
```
VITE_BACKEND_URL=https://tensicare-backend-prod-xxx.railway.app
```

### Railway (Backend)
```
PORT=3000
NODE_ENV=production
SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
SUPABASE_KEY=eyJhbGc...
GEMINI_API_KEY=AIzaSy...
FRONTEND_URL=https://tensicare.vercel.app
```

## MONITORING & MAINTENANCE

### Daily
- [ ] Check Vercel deployment dashboard
- [ ] Check Railway deployment dashboard
- [ ] Monitor error logs

### Weekly
- [ ] Review performance metrics
- [ ] Check API response times
- [ ] Monitor database usage

### Monthly
- [ ] Database backup verification
- [ ] Security audit
- [ ] Update dependencies (if needed)

## TROUBLESHOOTING

### Issue: "Cannot find module" on Vercel
**Solution**: 
- Check root directory is set to `tensicare-frontend/`
- Verify build command is correct
- Clear Vercel cache and redeploy

### Issue: Backend not connecting
**Solution**:
- Verify VITE_BACKEND_URL is correct in Vercel env
- Check Railway backend is running
- Test API health endpoint
- Check CORS configuration

### Issue: Database connection failing
**Solution**:
- Verify SUPABASE_URL in Railway env
- Verify SUPABASE_KEY is correct
- Test connection in Supabase dashboard
- Check network connectivity

### Issue: AI Chatbot not responding
**Solution**:
- Verify GEMINI_API_KEY in Railway env
- Check API quota in Google Cloud Console
- Test API key locally
- Check error logs in Railway

## NEXT STEPS (AFTER DEPLOYMENT)

1. **Share URLs** with team and stakeholders
2. **User testing** on production environment
3. **Performance tuning** if needed
4. **Custom domain** setup (optional)
5. **Analytics** setup (Google Analytics, etc)
6. **Monitoring** setup (Sentry, LogRocket)
7. **Backups** configuration
8. **Documentation** update

## SUCCESS CHECKLIST ✅

After completing all steps:

- [ ] Frontend deployed to Vercel
- [ ] Backend deployed to Railway
- [ ] Environment variables configured
- [ ] All tests passing
- [ ] Landing pages accessible
- [ ] Research flow working
- [ ] API responding
- [ ] Database connected
- [ ] Chatbot functional
- [ ] Mobile responsive
- [ ] SSL/HTTPS active
- [ ] URLs shared with team

## 🎉 DEPLOYMENT COMPLETE!

```
┌──────────────────────────────────────────┐
│   TENSICARE IS LIVE! 🚀                 │
├──────────────────────────────────────────┤
│ ✅ Frontend:  https://tensicare.vercel.app
│ ✅ Backend:   https://tensicare-backend...
│ ✅ Database:  Supabase (connected)     │
│ ✅ AI:        Google Generative AI     │
│ ✅ Status:    🟢 PRODUCTION READY      │
└──────────────────────────────────────────┘

Share your live URLs! 🎉
```

---

**Need help?** Check documentation or ask the team!
