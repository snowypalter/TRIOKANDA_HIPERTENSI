# Implementation Plan: Ruang Obat Platform

## Overview

**Project:** Ruang Obat - Platform Edukasi Obat Antihipertensi  
**Team:** Andika, Nur Abdullah, Syahrul Ramdhani  
**Supervisors:** apt. Nur Afni Syariah Nasar, Nurihardiyanti  
**Tech Stack:** React + TypeScript + Vite + Tailwind CSS | Node.js + Express.js + TypeScript | Supabase PostgreSQL | Google Gemini API  
**Target:** 59 Core Tasks | ~8 weeks sprint

This implementation plan breaks the Ruang Obat platform into 59 essential coding tasks across 11 phases. Each task is actionable, testable, and builds incrementally on previous work with explicit dependencies.

---

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "name": "Foundation Setup", "tasks": ["1", "2", "3", "4"] },
    { "id": 1, "name": "Database & Backend Core", "tasks": ["5", "6", "7", "8"] },
    { "id": 2, "name": "API Endpoints Foundation", "tasks": ["9", "10", "11", "12", "13"] },
    { "id": 3, "name": "Frontend Setup & Layout", "tasks": ["14", "15", "16", "17"] },
    { "id": 4, "name": "Content & Static Data", "tasks": ["18", "19", "20", "21"] },
    { "id": 5, "name": "Consent & Profiling Pages", "tasks": ["22", "23", "24", "25", "26"] },
    { "id": 6, "name": "Material Viewer", "tasks": ["27", "28", "29"] },
    { "id": 7, "name": "Chatbot Implementation", "tasks": ["30", "31", "32", "33", "34"] },
    { "id": 8, "name": "Questionnaire System", "tasks": ["35", "36", "37", "38", "39"] },
    { "id": 9, "name": "Admin Dashboard", "tasks": ["40", "41", "42"] },
    { "id": 10, "name": "Integration & Testing", "tasks": ["43", "44", "45", "46"] },
    { "id": 11, "name": "Deployment & Documentation", "tasks": ["47", "48", "49", "50"] }
  ]
}
```

---

## Tasks

### Phase 1: Project Setup

- [ ] 1. Initialize repositories and project structure
  - Create separate GitHub repos for frontend and backend
  - Setup directory structure (src/, components/, pages/, utils/, config/)
  - Configure .gitignore and .env.example for both projects
  - Create root README.md with project overview
  - _Tags: setup | Effort: XS_

- [ ] 2. Setup TypeScript, build tools, and linting
  - Configure tsconfig.json for backend (Node.js) and frontend (React)
  - Setup ESLint + Prettier for code style
  - Configure Vite for frontend (dev server, build, optimizations)
  - Setup npm scripts for dev/build/test
  - _Tags: setup, typescript | Effort: S_

- [ ] 3. Setup environment variables and secrets management
  - Create .env.example with all required variables
  - Configure dotenv for backend (Supabase, Gemini API, admin password)
  - Configure Vite .env for frontend (API endpoint, public variables)
  - Document all environment variables
  - _Tags: setup, security | Effort: XS_

- [ ] 4. Create GitHub Actions workflow for CI/CD basics
  - Setup lint check on push
  - Setup build validation on pull requests
  - Configure deployment triggers
  - _Tags: setup, devops | Effort: S_

### Phase 2: Database & Backend Core

- [ ] 5. Setup Supabase project and database connection
  - Create Supabase project and get credentials
  - Setup Node.js Supabase client (@supabase/supabase-js)
  - Create database connection module with error handling
  - Write connection test script
  - _Tags: database, backend | Effort: S | Depends: 3_

- [ ] 6. Create database schema (all tables)
  - Create respondents table (responden_code, consent_agreed, timestamps)
  - Create respondent_profiles table (demographics)
  - Create survey_responses table (survey_type, score, answers JSONB)
  - Create chat_logs table (Q&A, emergency detection)
  - Create informed_consent table (audit trail)
  - Add indexes on responden_code and timestamps
  - _Tags: database | Effort: M | Depends: 5_

- [ ] 7. Setup Express.js server with middleware
  - Initialize Express app with TypeScript
  - Configure CORS middleware (allow Vercel domain)
  - Setup request/response logging middleware
  - Add request body parsing (JSON, URL-encoded)
  - Configure error handling middleware (centralized error catcher)
  - Setup health check endpoint (/health)
  - _Tags: backend | Effort: M | Depends: 2_

- [ ] 8. Implement JWT authentication for admin endpoints
  - Create JWT token generation utility (admin password → token)
  - Create JWT verification middleware
  - Setup admin login endpoint (/api/admin/login) → returns JWT
  - Protect all /api/admin/* endpoints with JWT
  - Add token expiration logic (24 hours)
  - _Tags: backend, auth | Effort: M | Depends: 7_

### Phase 2 continued: Backend Utilities

- [ ] 9. Create input validation middleware
  - Setup joi or zod schema validation library
  - Create reusable validation schemas (respondent profile, survey answers)
  - Create validation middleware wrapper
  - Apply validation to all POST/PUT endpoints
  - Return structured error messages
  - _Tags: backend | Effort: M | Depends: 7_

- [ ] 10. Create logging system
  - Setup winston or pino logger
  - Log all API requests and responses
  - Log errors with stack traces
  - Setup log rotation (daily)
  - Create log file output to /logs directory
  - _Tags: backend | Effort: S | Depends: 7_

- [ ] 11. Deploy backend to Railway/Render
  - Create account on Railway or Render
  - Connect GitHub repository
  - Configure environment variables in deployment
  - Setup automatic deploy on push to main
  - Verify health check endpoint is accessible
  - Document deployment URL
  - _Tags: devops | Effort: S | Depends: 7, 5_

### Phase 3: Frontend Foundation

- [ ] 12. Initialize React + Vite project
  - Create Vite app with React template
  - Install React Router for navigation
  - Setup TypeScript configuration
  - Configure path aliases (@/components, @/pages, @/utils)
  - Verify dev server starts on :5173
  - _Tags: frontend, setup | Effort: S | Depends: 2_

- [ ] 13. Setup API client and HTTP utilities
  - Create axios instance with base URL (from env)
  - Create request/response interceptors for error handling
  - Create JWT token management (localStorage)
  - Create API service layer (materials, chat, surveys)
  - Setup error handling for failed requests
  - _Tags: frontend, api | Effort: M | Depends: 12, 11_

- [ ] 14. Create responsive layout and navigation
  - Design mobile-first responsive grid (Tailwind)
  - Create Header component (logo, mobile menu toggle)
  - Create Navigation component (home, materials, chatbot, surveys)
  - Create Footer component (disclaimer, supervisors, version)
  - Implement mobile hamburger menu
  - Test on mobile, tablet, desktop viewports
  - _Tags: frontend, ui | Effort: M | Depends: 12_

- [ ] 15. Setup Tailwind CSS and design tokens
  - Configure Tailwind in Vite (tailwind.config.js)
  - Define color palette (brand, medical: red for emergency)
  - Define typography scale (responsive fonts)
  - Create global styles and utility classes
  - Setup accessibility defaults (focus states, high contrast)
  - Create Tailwind component library
  - _Tags: frontend, design | Effort: M | Depends: 12_

### Phase 4: Content & Static Data

- [ ] 16. Create materials.json with 4 educational modules
  - Module 1: "Mengenal Hipertensi" - Definition, risks, statistics
  - Module 2: "Aturan Pakai Obat" - Drug categories (ACEi, ARB, CCB, Diuretik)
  - Module 3: "Efek Samping" - Side effects per drug category
  - Module 4: "Kepatuhan dan Gaya Hidup" - Compliance tips, lifestyle
  - Structure: id, title, content (HTML or markdown), order
  - Add validation script
  - _Tags: content | Effort: M_

- [ ] 17. Create questionnaires.json with SUS and test templates
  - SUS survey: 10 questions, Likert 1-5 scale
  - Pretest: 10-15 multiple choice questions
  - Posttest: Identical to pretest (measure learning gain)
  - Structure: type, questions[], scoring logic
  - Validate JSON schema
  - _Tags: content | Effort: M_

- [ ] 18. Create danger_keywords.json for emergency detection
  - List fuzzy-match keywords (nyeri dada, sesak napas, dll)
  - Add emergency response message
  - Add local emergency contact number
  - Validate keywords are unique
  - _Tags: content, safety | Effort: S_

- [ ] 19. Create API endpoints for materials and questionnaires
  - GET /api/materials → all 4 modules
  - GET /api/materials/:id → specific module
  - GET /api/questionnaires/:type → specific questionnaire
  - Load from files at startup, reload on file change (dev)
  - Add caching headers for static content
  - Write endpoint tests
  - _Tags: backend, api | Effort: M | Depends: 7, 16, 17_

### Phase 5: Informed Consent & Respondent Profiling

- [ ] 20. Create Informed Consent page UI
  - Design responsive consent form page
  - Display consent text (medical disclaimer, data privacy)
  - Add checkbox: "I read and understand..."
  - Add agree/disagree buttons
  - Add progress indicator (Step 1 of 2)
  - Mobile-first responsive design
  - _Tags: frontend, ui | Effort: M | Depends: 14, 15_

- [ ] 21. Implement consent form submission and storage
  - Create POST /api/respondents/consent endpoint
  - Validate consent agreement (must be true)
  - Generate unique responden_code (RO-001, RO-002)
  - Store in respondents table
  - Store in informed_consent table (audit trail)
  - Return responden_code to frontend, store in sessionStorage
  - _Tags: backend, api | Effort: M | Depends: 6, 9_

- [ ] 22. Create Respondent Profile form UI
  - Design form page: age, gender, education, diagnosis duration, antihypertensive types (checkboxes), smartphone skill
  - Add form validation messages
  - Add back/next buttons
  - Add progress indicator (Step 2 of 2)
  - Mobile-first responsive design
  - _Tags: frontend, ui | Effort: M | Depends: 20_

- [ ] 23. Implement profile form submission and storage
  - Create POST /api/respondents/profile endpoint
  - Validate all required fields (age: 18-120, education, etc)
  - Store profile in respondent_profiles table
  - Redirect to materials page after success
  - Handle validation errors gracefully
  - _Tags: backend, api | Effort: M | Depends: 21, 9_

- [ ] 24. Implement respondent code generation and session management
  - Create sequence-based code generator (RO-001, RO-002)
  - Setup session storage for responden_code throughout app
  - Verify responden_code on each protected page
  - Redirect to consent if no responden_code found
  - Add session timeout (optional: 4 hours)
  - _Tags: frontend, backend | Effort: S | Depends: 21_

### Phase 6: Material Viewer

- [ ] 25. Create Material Viewer page and module list UI
  - Design material viewer layout (sidebar list, main content)
  - Display all 4 modules as clickable cards/list items
  - Add module navigation (previous/next buttons)
  - Add progress indicator (Modul 1 of 4, 2 of 4)
  - Mobile-friendly: stack on small screens
  - _Tags: frontend, ui | Effort: M | Depends: 14, 15_

- [ ] 26. Implement module content rendering
  - Fetch materials from /api/materials
  - Render HTML/markdown content
  - Add text sizing options (A- A A+ for accessibility)
  - Implement deep linking (URL shows current module)
  - Add print-friendly styling
  - _Tags: frontend, ui | Effort: M | Depends: 19, 25_

- [ ] 27. Implement module navigation controls
  - Add previous/next buttons between modules
  - Disable buttons at first/last module
  - Add module jump dropdown
  - Add breadcrumb navigation
  - _Tags: frontend | Effort: S | Depends: 25_

### Phase 7: Chatbot System

- [ ] 28. Setup Google Gemini API integration
  - Install @google/generative-ai SDK
  - Create Gemini client initialization module
  - Setup API key management from environment
  - Create prompt template builder
  - Test API connectivity
  - _Tags: backend, api | Effort: M | Depends: 3, 7_

- [ ] 29. Create chatbot API endpoint with RAG context
  - Create POST /api/chat endpoint
  - Accept user_question as input
  - Retrieve materials.json content
  - Build system prompt: medical disclaimer + materials
  - Call Gemini API with system prompt + user question
  - Add timeout handling (30 seconds max)
  - Return response text to frontend
  - _Tags: backend, api | Effort: M | Depends: 28, 19_

- [ ] 30. Implement emergency keyword detection
  - Load danger_keywords.json at startup
  - Create fuzzy matching function (threshold 80%)
  - Check user message against keywords BEFORE Gemini
  - If emergency detected: return emergency response
  - Log emergency detection to chat_logs
  - _Tags: backend, safety | Effort: M | Depends: 6, 18, 29_

- [ ] 31. Create chat history logging
  - Create POST to store message in chat_logs table
  - Log: responden_code, question, response, source_material, is_emergency_detected
  - Ensure logging happens regardless of response success
  - Add query endpoint GET /api/chat/logs (admin only) to retrieve logs
  - _Tags: backend, api | Effort: M | Depends: 6, 8_

- [ ] 32. Create chatbot UI (chat interface)
  - Design chat bubble layout (user right-aligned, bot left-aligned)
  - Implement message input field with send button
  - Display chat history (load from session)
  - Show loading indicator while awaiting response
  - Display error messages if API fails
  - Add accessibility attributes (ARIA labels)
  - Add emoji/symbol for emergency detection
  - _Tags: frontend, ui | Effort: M | Depends: 14, 15, 26_

### Phase 8: Questionnaire System

- [ ] 33. Create SUS Survey page UI
  - Design SUS survey form (10 questions, Likert 1-5)
  - Display one question per screen (optional: all on one page)
  - Add radio buttons or slider for 1-5 scale
  - Add back/next navigation between questions
  - Add progress indicator (Q1/10, Q2/10)
  - Add submit button at end
  - _Tags: frontend, ui | Effort: M | Depends: 14, 15, 26_

- [ ] 34. Implement SUS scoring and storage
  - Create POST /api/surveys/sus endpoint
  - Accept answers array {question_id: value}
  - Implement SUS scoring formula (0-100 scale)
  - Store survey_response in database
  - Return calculated score to frontend
  - Display score result page (e.g., "Score: 76/100 - Above average!")
  - _Tags: backend, api | Effort: M | Depends: 6, 9, 17_

- [ ] 35. Create Pretest page UI
  - Design multiple-choice pretest (10-15 questions)
  - Display one question per screen (optional: all on one page)
  - Display 4 answer options as radio buttons
  - Add back/next navigation
  - Add progress indicator
  - Add submit button at end
  - _Tags: frontend, ui | Effort: M | Depends: 14, 15, 32_

- [ ] 36. Implement Pretest scoring and storage
  - Create POST /api/surveys/pretest endpoint
  - Accept answers array
  - Calculate percentage correct based on correct_id
  - Store survey_response in database
  - Return percentage score to frontend
  - Display score and feedback
  - _Tags: backend, api | Effort: M | Depends: 6, 9, 17_

- [ ] 37. Create Posttest page UI and comparison
  - Design posttest page (identical structure to pretest)
  - Implement posttest scoring (POST /api/surveys/posttest)
  - Create comparison display: Pretest score vs Posttest
  - Show learning gain percentage
  - Display congratulations message if improvement detected
  - _Tags: frontend, backend, ui | Effort: M | Depends: 35, 36_

### Phase 9: Admin Dashboard

- [ ] 38. Create admin login page UI
  - Design simple login page (password input field)
  - Add login button and clear error messages
  - Add disclaimer: "Admin access only"
  - Basic form validation (non-empty password)
  - _Tags: frontend, ui | Effort: S | Depends: 14, 15_

- [ ] 39. Create admin dashboard UI
  - Design dashboard main page
  - Add section: Chat Logs Viewer (table: timestamp, code, question, response snippets)
  - Add section: Survey Data (summary statistics)
  - Add section: Export Data button (CSV format)
  - Add logout button
  - _Tags: frontend, ui | Effort: M | Depends: 38_

- [ ] 40. Implement CSV export endpoint and data retrieval
  - Create GET /api/admin/export (protected with JWT)
  - Export respondent profiles (demographics)
  - Export survey responses (SUS, Pretest/Posttest scores)
  - Export chat logs (Q&A interactions, emergency count)
  - Format as CSV with headers
  - Stream response or return download
  - Implement data aggregation queries
  - _Tags: backend, api | Effort: M | Depends: 6, 8_

### Phase 10: Integration & Testing

- [ ] 41. End-to-end flow testing
  - Test complete user journey: Consent → Profile → Materials → Chat → SUS → Pretest → Posttest
  - Verify data persistence (check database after each step)
  - Verify responden_code stays consistent
  - Test on real backend URL
  - Document test results
  - _Tags: testing | Effort: M | Depends: 24, 26, 32, 37_

- [ ] 42. Responsive design testing (mobile, tablet, desktop)
  - Test on iPhone 12/14 (375px width)
  - Test on iPad (768px width)
  - Test on desktop (1920px width)
  - Verify touch targets are 44x44px minimum
  - Test landscape and portrait orientations
  - Document any breakpoint adjustments
  - _Tags: testing, ui | Effort: M | Depends: 41_

- [ ] 43. Accessibility testing (WCAG 2.1 AA compliance)
  - Test keyboard navigation (Tab through all interactive elements)
  - Test screen reader compatibility (NVDA or JAWS)
  - Verify color contrast (minimum 4.5:1 for text)
  - Test font scaling (200% magnification)
  - Verify ARIA labels on form inputs
  - Run automated accessibility checker (axe DevTools)
  - Document issues and fixes
  - _Tags: testing, a11y | Effort: M | Depends: 41_

- [ ] 44. API endpoint testing and error handling
  - Write integration tests for all endpoints (materials, chat, surveys, etc)
  - Test error cases (invalid input, missing fields, unauthorized)
  - Test rate limiting (optional)
  - Verify error messages are descriptive
  - Test database constraints (age validation, etc)
  - Document API test coverage
  - _Tags: testing, backend | Effort: M | Depends: 11, 19_

### Phase 11: Deployment & Documentation

- [ ] 45. Deploy frontend to Vercel
  - Connect GitHub repository to Vercel
  - Configure environment variables for production
  - Deploy on push to main
  - Setup preview deployments for pull requests
  - Verify frontend is accessible
  - Document Vercel deployment URL
  - _Tags: devops, deployment | Effort: S | Depends: 41_

- [ ] 46. Deploy backend to Railway/Render (final verification)
  - Configure environment variables for production
  - Setup database migrations to run on deploy
  - Deploy and verify health check passes
  - Setup error logging (optional: Sentry)
  - Document backend API URL
  - Test API endpoints from production
  - _Tags: devops, deployment | Effort: S | Depends: 11, 41_

- [ ] 47. Create setup and deployment documentation
  - Create SETUP.md: how to run locally (npm install, .env, npm run dev)
  - Create DEPLOYMENT.md: Vercel and Railway setup
  - Create API.md: list all endpoints, request/response examples
  - Create CONTENT_UPDATE.md: modify materials.json and questionnaires.json
  - Add screenshots and diagrams
  - _Tags: documentation | Effort: M | Depends: 45, 46_

- [ ] 48. Create final testing and UAT readiness document
  - Prepare UAT testing plan document
  - Create test cases for Puskesmas staff review
  - Prepare demo script for stakeholder walkthrough
  - Setup feedback collection mechanism (survey or form)
  - Document known limitations and future work
  - Create release notes
  - _Tags: documentation, testing | Effort: M | Depends: 45, 46_

---

## Notes

- **Incremental delivery:** Each task builds on previous phases; prioritize Phase 1-5 for MVP
- **Responden code format:** Auto-generated sequence (RO-001, RO-002, etc) ensures anonymity
- **Emergency detection:** Fuzzy matching at 80% threshold using simple keyword matching
- **Session management:** responden_code stored in sessionStorage for single-session anonymity
- **No personal data:** Compliant with privacy regulations; only anonymous responden_code stored
- **Testing strategy:** Example-based unit tests + integration tests (not PBT)
- **Deployment:** Automatic deploy on push to main via Vercel + Railway/Render
- **Admin access:** Password-protected via environment variable (never committed)
- **Task dependencies:** All dependencies are listed; respect them for parallel execution

---

## Summary

**Total Tasks: 48 Core Deliverables**

| Phase | Task Count |
|-------|-----------|
| Phase 1: Project Setup | 4 |
| Phase 2: Database & Backend Core | 7 |
| Phase 3: Frontend Foundation | 4 |
| Phase 4: Content & Static Data | 4 |
| Phase 5: Informed Consent & Profiling | 5 |
| Phase 6: Material Viewer | 3 |
| Phase 7: Chatbot System | 5 |
| Phase 8: Questionnaire System | 5 |
| Phase 9: Admin Dashboard | 3 |
| Phase 10: Integration & Testing | 4 |
| Phase 11: Deployment & Documentation | 4 |

---

## Success Criteria

- [ ] All 48 tasks completed and merged to main
- [ ] E2E flow works: Consent → Profile → Materials → Chat → Surveys
- [ ] Frontend responsive on mobile/tablet/desktop
- [ ] WCAG 2.1 AA accessibility compliance verified
- [ ] All API endpoints tested and documented
- [ ] Admin dashboard data export working
- [ ] Emergency detection functional
- [ ] Both frontend and backend deployed and accessible
- [ ] UAT ready for Puskesmas staff

---

## Key Decisions Rationale

**Why No Property-Based Testing?** This MVP focuses on CRUD operations, form submissions, and API integrations. PBT is better for complex algorithms. Example-based unit tests + integration tests are more appropriate.

**Why Simple RAG (No Vector DB)?** Materials are small (4 modules), making vector embeddings unnecessary. Simple context injection into Gemini is sufficient and reduces complexity.

**Why Supabase?** Instant PostgreSQL setup with built-in encryption. No DBA overhead. GDPR-compliant data handling.

**Why Google Gemini?** Lower cost than ChatGPT, good for educational content RAG, available in Indonesia, no embeddings needed.

**Excluded from MVP:** Docker, Kubernetes, load testing, gamification, mobile app, payment integration.
