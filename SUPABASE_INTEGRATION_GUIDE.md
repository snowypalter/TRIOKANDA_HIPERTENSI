# Supabase Integration Guide - TensiCare Backend

**Status:** ✅ Fully Configured  
**Date:** November 28, 2026

---

## 📋 Configuration Summary

### Environment Variables Configured

**Backend** (`tensicare-backend/.env`):
```env
SUPABASE_URL=https://srdfofrsgvkcgoqobedw.supabase.co
SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
SUPABASE_SECRET_KEY=your_supabase_secret_key
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

**Frontend** (`tensicare-frontend/.env`):
```env
VITE_SUPABASE_URL=https://srdfofrsgvkcgoqobedw.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_ZEVYs_P5ICHDZS6yZjOkNA_o60_SopL
VITE_SUPABASE_ANON_KEY=sb_publishable_ZEVYs_P5ICHDZS6yZjOkNA_o60_SopL
```

---

## 📁 Backend Services Created

### 1. Supabase Client Initialization
**File:** `tensicare-backend/src/lib/supabase.ts`

Provides two Supabase clients:
- `supabaseAdmin` - Uses service role key for admin/backend operations
- `supabase` - Uses anon key for user operations

Includes connection verification function: `verifySupabaseConnection()`

### 2. Informed Consent Service
**File:** `tensicare-backend/src/services/InformedConsentService.ts`

Methods:
- `saveConsent()` - Save informed consent record
- `checkRespondentExists()` - Check if respondent already registered
- `getConsent()` - Retrieve consent by respondent code

**Database Table:** `informed_consent`

### 3. Respondent Profile Service
**File:** `tensicare-backend/src/services/RespondentProfileService.ts`

Methods:
- `saveProfile()` - Save or update respondent profile (7 kovariat ANCOVA)
- `getProfile()` - Get profile by respondent code
- `getAllProfiles()` - Get all profiles (for admin)

**Database Table:** `respondent_profiles`

**7 Kovariat Columns:**
1. age (INTEGER)
2. gender (CHAR)
3. education (VARCHAR)
4. occupation (VARCHAR)
5. bp_medication (BOOLEAN)
6. bp_medication_duration (VARCHAR)
7. comorbidity (VARCHAR)

### 4. Questionnaire Service
**File:** `tensicare-backend/src/services/QuestionnaireService.ts`

Methods:
- `saveResponse()` - Save single questionnaire response
- `saveResponses()` - Save multiple responses
- `getResponses()` - Get responses by respondent and type
- `calculateSummary()` - Calculate score summary

**Database Table:** `questionnaire_responses`

**Questionnaire Types:**
- pretest
- posttest
- sus

### 5. Chat Log Service
**File:** `tensicare-backend/src/services/ChatLogService.ts`

Methods:
- `saveMessage()` - Save single chat message
- `saveConversation()` - Save conversation (multiple messages)
- `getChatHistory()` - Get all messages for respondent
- `getLatestMessages()` - Get recent messages (for context)
- `countMessages()` - Count messages for respondent

**Database Table:** `chat_logs`

---

## 🧪 Testing Connection

### Test Script
**File:** `tensicare-backend/scripts/test-supabase.cjs`

Run test:
```bash
cd tensicare-backend
node scripts/test-supabase.cjs
```

**What it tests:**
1. ✅ Connection to Supabase
2. ✅ Insert test data
3. ✅ Read test data
4. ✅ Update test data
5. ✅ Delete test data
6. ✅ Verify deletion
7. ✅ Table statistics for all supported tables

---

## 📊 Database Tables

### Expected Tables in Supabase

| Table | Purpose | Service |
|-------|---------|---------|
| `informed_consent` | Participant consent tracking | InformedConsentService |
| `respondent_profiles` | 7 kovariat ANCOVA data | RespondentProfileService |
| `questionnaire_responses` | Individual question responses | QuestionnaireService |
| `chat_logs` | Chatbot conversation history | ChatLogService |
| `test_attempts` | Optional test tracking | - |
| `profiles` | Optional user profiles | - |

### Table Columns Reference

**informed_consent:**
```sql
- respondent_code (VARCHAR, UNIQUE PRIMARY KEY)
- agreed (BOOLEAN)
- ip_address (VARCHAR)
- user_agent (VARCHAR)
- consent_date (TIMESTAMP)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

**respondent_profiles:**
```sql
- respondent_code (VARCHAR, FK to informed_consent)
- age (INTEGER)
- gender (CHAR(1) - M/F)
- education (VARCHAR)
- occupation (VARCHAR)
- bp_medication (BOOLEAN)
- bp_medication_duration (VARCHAR)
- comorbidity (VARCHAR)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

**questionnaire_responses:**
```sql
- respondent_code (VARCHAR, FK)
- questionnaire_type (VARCHAR - pretest/posttest/sus)
- question_id (VARCHAR)
- question_text (TEXT)
- answer (INTEGER 1-5)
- start_time (TIMESTAMP)
- end_time (TIMESTAMP)
- created_at (TIMESTAMP)
```

**chat_logs:**
```sql
- respondent_code (VARCHAR, FK)
- role (VARCHAR - user/assistant)
- content (TEXT)
- model (VARCHAR)
- tokens_used (INTEGER)
- message_timestamp (TIMESTAMP)
- created_at (TIMESTAMP)
```

---

## 🚀 Starting the Backend

### With TypeScript (Development)
```bash
cd tensicare-backend
npm install
npm run dev
```

**Output should show:**
```
🚀 Initializing TensiCare Backend...

📊 Checking Supabase connection...
✅ Supabase connection successful

✅ TensiCare Backend running at http://localhost:3000
📡 Health check: http://localhost:3000/health
🤖 Chatbot API: http://localhost:3000/api/chatbot/ask
📚 Knowledge Base: http://localhost:3000/api/chatbot/knowledge-base/stats
```

### With Production Build
```bash
cd tensicare-backend
npm run build
npm start
```

---

## 🔄 Data Flow

### 1. Informed Consent Flow
```
Frontend (Step 1) → Backend /api/informed-consent → Supabase informed_consent
                                                   ↓
                                            Record created with:
                                            - respondent_code: RO-001
                                            - agreed: true
                                            - timestamp
```

### 2. Profile Flow
```
Frontend (Step 2) → Backend /api/profiles → Supabase respondent_profiles
                                           ↓
                                      Record created with:
                                      - 7 kovariat variables
                                      - timestamps
```

### 3. Questionnaire Flow
```
Frontend (Step 3/5) → Backend /api/questionnaire → Supabase questionnaire_responses
                                                  ↓
                                            Individual responses saved:
                                            - pretest/posttest/sus type
                                            - question IDs & answers
                                            - timestamps
```

### 4. Chat Flow
```
Frontend (Step 4) → Backend /api/chatbot → Supabase chat_logs
                                          ↓
                                     Messages saved:
                                     - user/assistant role
                                     - message content
                                     - timestamp
```

---

## ✅ Integration Checklist

- [x] Supabase credentials configured in .env files
- [x] Supabase client initialized (`src/lib/supabase.ts`)
- [x] Connection verification function created
- [x] InformedConsentService implemented
- [x] RespondentProfileService implemented
- [x] QuestionnaireService implemented
- [x] ChatLogService implemented
- [x] Test script created (`scripts/test-supabase.cjs`)
- [x] Backend index.ts updated with Supabase check
- [x] Dependencies installed (@supabase/supabase-js)
- [x] Ready for database connection testing

---

## 🎯 Next Steps

1. **Verify Connection:**
   ```bash
   cd tensicare-backend
   node scripts/test-supabase.cjs
   ```

2. **Start Backend:**
   ```bash
   npm run dev
   ```

3. **Start Frontend:**
   ```bash
   cd tensicare-frontend
   npm run dev
   ```

4. **Test in Browser:**
   - Open http://localhost:5173
   - Complete 6-step workflow
   - Data should be saved to Supabase

---

## 📞 Troubleshooting

### "Missing Supabase credentials"
- Check `.env` file has all required variables
- Verify no typos in SUPABASE_URL and keys
- Restart backend after .env changes

### "Connection failed"
- Verify Supabase URL is correct: https://srdfofrsgvkcgoqobedw.supabase.co
- Check internet connection
- Verify Supabase project is running

### "Table not found"
- Verify table names match Supabase database exactly
- Run schema.sql if tables don't exist
- Check table permissions (RLS policies)

### "Permission denied"
- Using correct service role key for backend operations
- Check RLS policies on tables
- Verify user has appropriate permissions

---

**All Supabase integration complete and ready for testing!** ✅
