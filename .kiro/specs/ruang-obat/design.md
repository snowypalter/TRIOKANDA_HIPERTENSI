# Ruang Obat Platform - Design Document

## Overview

**Project:** Ruang Obat - Platform Edukasi Obat Antihipertensi  
**Purpose:** Meningkatkan pengetahuan pasien hipertensi tentang penggunaan obat antihipertensi di lingkungan Puskesmas  
**Target User:** Pasien hipertensi (mayoritas lansia), Puskesmas staff  
**Responden Code Format:** RO-XXX (anonim, non-pribadi)

**Research Team:**
- Andika Bella Pratama Putra
- Nur Abdullah Kholiq
- Syahrul Ramdhani
- **Pembimbing:** apt. Nur Afni Syariah Nasar M.Farm, Nurihardiyanti M.Farm

**Tech Stack:**

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18 + TypeScript + Vite + Tailwind CSS |
| **Backend** | Node.js + Express.js + TypeScript |
| **Database** | Supabase PostgreSQL |
| **LLM/RAG** | Google Gemini API (simple RAG, no embeddings) |
| **Auth** | Environment variable password (admin) |
| **Deployment** | Vercel (frontend) + Railway/Render (backend) |

---

## Architecture

```
┌─────────────────────────────────────────┐
│   React SPA (Vite)                      │
│  ┌─────────────────────────────────────┤
│  │ Home | Materials | Chatbot | Surveys│
│  │       Admin (password-protected)     │
│  └──────────────────┬────────────────────┤
│                     │ HTTPS              │
├─────────────────────┼────────────────────┐
│  Express.js Backend                     │
│  ┌─────────────────────────────────────┤
│  │ /api/materials (read materials.json) │
│  │ /api/chat (Gemini + RAG)            │
│  │ /api/surveys (CRUD)                 │
│  │ /api/logs (chatbot logs)            │
│  │ /api/admin/export (CSV export)      │
│  └──────────────────┬────────────────────┤
│                     │                    │
├─────────────────────┼────────────────────┐
│  Supabase PostgreSQL                    │
│  ┌─────────────────────────────────────┤
│  │ surveys (SUS, Pretest, Posttest)   │
│  │ respondent_profiles (demographics)  │
│  │ chat_logs (Q&A history)            │
│  │ informed_consent (audit)            │
│  └──────────────────────────────────────┤
├─────────────────────────────────────────┐
│  Static JSON Files (repo)               │
│  ├─ materials.json (4 modules)          │
│  ├─ questionnaires.json (SUS/Pre/Post) │
│  └─ danger_keywords.json (emergency)    │
└─────────────────────────────────────────┘
```

---

## Components and Interfaces

```sql
-- Informed Consent & Respondent Tracking
CREATE TABLE respondents (
  id SERIAL PRIMARY KEY,
  responden_code VARCHAR(10) UNIQUE NOT NULL, -- RO-001, RO-002, etc
  consent_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  consent_agreed BOOLEAN NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Respondent Demographics (after consent)
CREATE TABLE respondent_profiles (
  id SERIAL PRIMARY KEY,
  responden_code VARCHAR(10) NOT NULL REFERENCES respondents(responden_code),
  age INT CHECK (age >= 18 AND age <= 120),
  gender VARCHAR(20), -- Laki-laki, Perempuan
  education VARCHAR(50),
  diagnosis_duration VARCHAR(50),
  antihypertensive_types TEXT[], -- {ACEi, ARB, CCB, Diuretik}
  education_history VARCHAR(100),
  smartphone_skill VARCHAR(50),
  filled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Survey Responses
CREATE TABLE survey_responses (
  id SERIAL PRIMARY KEY,
  responden_code VARCHAR(10) NOT NULL REFERENCES respondents(responden_code),
  survey_type VARCHAR(20), -- SUS, Pretest, Posttest
  score INT,
  answers JSONB, -- {question_id: answer_id}
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Chatbot Interaction Logs
CREATE TABLE chat_logs (
  id SERIAL PRIMARY KEY,
  responden_code VARCHAR(10) REFERENCES respondents(responden_code),
  user_question TEXT NOT NULL,
  chatbot_response TEXT NOT NULL,
  source_material VARCHAR(255), -- which module/material was referenced
  is_emergency_detected BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Data Models

### materials.json
```json
{
  "modules": [
    {
      "id": 1,
      "title": "Mengenal Hipertensi",
      "content": "[CONTENT FROM PNPK HIPERTENSI KEMENKES 2026, VALIDATED BY APOTEKER]",
      "order": 1
    },
    {
      "id": 2,
      "title": "Aturan Pakai Obat",
      "content": "Disclaimer: Dosis harus sesuai resep dokter...[GENERAL CATEGORIES: ACEi, ARB, CCB, Diuretik]",
      "order": 2
    },
    {
      "id": 3,
      "title": "Efek Samping",
      "content": "[VALIDATED SIDE EFFECTS]",
      "order": 3
    },
    {
      "id": 4,
      "title": "Kepatuhan dan Gaya Hidup",
      "content": "[COMPLIANCE & LIFESTYLE TIPS]",
      "order": 4
    }
  ]
}
```

### questionnaires.json
```json
{
  "SUS": {
    "type": "Likert1-5",
    "questions": [
      {"id": "sus_1", "text": "Saya pikir saya akan sering menggunakan platform ini", "weight": 1},
      {"id": "sus_2", "text": "Platform ini tidak perlu rumit", "weight": 2}
    ]
  },
  "Pretest": {
    "type": "MultipleChoice",
    "questions": [
      {"id": "pre_1", "text": "Apa itu hipertensi?", "options": ["...", "...", "..."], "correct": 0}
    ]
  },
  "Posttest": {
    "type": "MultipleChoice",
    "questions": []
  }
}
```

### danger_keywords.json
```json
{
  "keywords": [
    "nyeri dada", "sesak napas", "lemah satu sisi", "pusing berat"
  ],
  "response": "Kondisi Anda memerlukan pertolongan segera! Silakan pergi ke fasilitas kesehatan terdekat atau hubungi ambulans.",
  "emergency_number": "[LOCAL AMBULANCE NUMBER]"
}
```

---

## Error Handling

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/materials` | Get all materials (4 modules) |
| GET | `/api/materials/:id` | Get specific module |
| POST | `/api/chat` | Send user question → Gemini RAG |
| GET | `/api/chat/logs` | Get chat history (admin only) |
| POST | `/api/surveys/:type` | Submit survey (SUS/Pretest/Posttest) |
| GET | `/api/surveys/:code` | Get survey scores |
| POST | `/api/respondents/consent` | Save informed consent |
| POST | `/api/respondents/profile` | Save demographic data |
| GET | `/api/admin/export` | Export all data as CSV (password protected) |

---

## Testing Strategy

```
User Question
    ↓
[Check emergency keywords] → YES → Return emergency response
    ↓ NO
[Get materials.json content]
    ↓
[Combine with question into Gemini prompt]
    ↓
Gemini API Response
    ↓
[Save to chat_logs table]
    ↓
Return to user + source material reference
```

**Gemini Prompt Template:**
```
Anda adalah chatbot pendidikan obat antihipertensi berdasarkan data tervalidasi.
Jawab HANYA berdasarkan materi berikut. Jika pertanyaan tidak ada di materi, katakan: "Pertanyaan ini sebaiknya ditanyakan ke dokter/apoteker Puskesmas."

Materi: {materials.json content}

Larangan:
- Jangan diagnosis penyakit
- Jangan ubah dosis
- Jangan sarankan berhenti obat

Disclaimer: "Chatbot ini bukan pengganti tenaga kesehatan."

Pertanyaan: {user_question}
```

---

## Security

- **No personal data stored:** Only anonymous responden_code (RO-XXX)
- **API key:** Stored in .env, never in code
- **HTTPS only:** All transit encrypted
- **Admin auth:** Environment variable password
- **Database:** Supabase encryption at rest
- **GDPR-compliant:** No name, NIK, phone, address collected
- **Informed consent:** Mandatory before platform access

---

## Accessibility

- **Font:** Minimum 16px, sans-serif
- **Color contrast:** Minimum 4.5:1
- **Touch targets:** 44x44px minimum
- **Keyboard navigation:** Full support
- **Clear error messages:** Plain Indonesian, instructions provided
- **No jargon:** Medical terms explained simply
- **Simple layout:** Max 3-4 main menus, no cognitive overload

---

## 10. MVP Scope

### INCLUDED
- Home page + materials (4 modules)
- Chatbot (Gemini RAG)
- SUS + Pretest + Posttest surveys
- Respondent profiling (demographics)
- Admin dashboard (logs + CSV export)
- Informed consent flow
- Emergency keyword detection

### EXCLUDED
- Vector embeddings / Pinecone
- Docker / docker-compose
- Load testing / performance optimization
- Gamification / social features
- Advanced analytics
- Local LLM models
- Payment integration
- Mobile app (web only)

---

## Implementation Checklist

- [ ] Supabase project setup + schema creation
- [ ] React app structure (pages, components)
- [ ] Express backend scaffolding
- [ ] materials.json + questionnaires.json creation
- [ ] Gemini API integration (basic RAG)
- [ ] Admin password authentication
- [ ] CSV export functionality
- [ ] Responsive design (Tailwind)
- [ ] Deploy frontend (Vercel)
- [ ] Deploy backend (Railway/Render)
- [ ] Testing + UAT with Puskesmas staff


---

## Note on Property-Based Testing

This MVP platform is **not suitable for property-based testing (PBT)** because:
- Primary functionality: CRUD operations, form submissions, API integrations
- UI/rendering: Survey forms, materials display, chat interface
- Simple data transformations: No complex algorithms requiring universal properties
- Alternative strategy: Example-based unit tests + integration tests for core workflows
