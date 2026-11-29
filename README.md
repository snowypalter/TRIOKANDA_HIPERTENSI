# TensiCare - Platform Edukasi Hipertensi dan Penelitian

![TensiCare Logo](https://img.shields.io/badge/TensiCare-v1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-Production%20Ready-brightgreen)

**TensiCare** adalah platform penelitian berbasis web yang mengintegrasikan edukasi pasien hipertensi dengan teknologi AI (Retrieval-Augmented Generation) dan analisis data komprehensif.

---

## 📋 Daftar Isi

- [Deskripsi Proyek](#deskripsi-proyek)
- [Tim Peneliti](#tim-peneliti)
- [Fitur Utama](#fitur-utama)
- [Struktur Proyek](#struktur-proyek)
- [Quick Start](#quick-start)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Database (Supabase)](#database-supabase)
- [Panduan Pengembang](#panduan-pengembang)

---

## 📖 Deskripsi Proyek

TensiCare adalah platform edukasi interaktif yang dirancang untuk penelitian tentang efektivitas edukasi hipertensi pada pasien. Platform ini menggabungkan:

- **Frontend Web** berbasis React 18 dengan TypeScript
- **Backend API** berbasis Express.js
- **RAG Chatbot** menggunakan Gemini AI
- **Database** Supabase (PostgreSQL)
- **Knowledge Base** 9 dokumen markdown tentang hipertensi (1.2 MB)

### Tujuan Penelitian
Mengevaluasi efektivitas platform edukasi TensiCare dalam meningkatkan pengetahuan dan kesadaran pasien tentang pengobatan antihipertensi melalui analisis pre-test, post-test, dan System Usability Scale (SUS).

### Kriteria ANCOVA
Platform mengumpulkan 7 kovariat untuk analisis ANCOVA:
1. **Usia** (Age)
2. **Jenis Kelamin** (Gender: M/F)
3. **Pendidikan** (Education)
4. **Pekerjaan** (Occupation)
5. **Riwayat Pengobatan TD** (BP Medication: Yes/No)
6. **Durasi Pengobatan** (Medication Duration)
7. **Penyakit Penyerta** (Comorbidity)

---

## 👥 Tim Peneliti

### Peneliti Utama
1. **Andika Bella Pratama Putra** - Mahasiswa Program Studi Farmasi
2. **Nur Abdullah Kholiq** - Mahasiswa Program Studi Farmasi
3. **Syahrul Ramdhani** - Mahasiswa Program Studi Farmasi

### Pembimbing Akademik
1. **apt. Nur Afni Syariah Nasar, M.Farm** - Dosen Pembimbing Utama
2. **Nurihardiyanti, M.Farm** - Dosen Pembimbing Pendamping

### Institusi
Institut Kesehatan Widya Dharma Husada Tangerang - Program Studi S1 Farmasi Klinik dan Komunitas

---

## ✨ Fitur Utama

### 1. Alur Penelitian 6 Langkah (Sequential Workflow)
```
Step 1: Informed Consent (Persetujuan Responden)
        ↓
Step 2: Respondent Profile (Profil Responden - 7 Kovariat)
        ↓
Step 3: Pretest (Kuesioner Pretest - 8 Pertanyaan)
        ↓
Step 4: Education + Chatbot (Edukasi + Tanya-Jawab AI)
        ↓
Step 5: Posttest + SUS (Posttest + System Usability Scale)
        ↓
Step 6: Admin Dashboard (Dashboard Admin - Export Data)
```

### 2. Chatbot dengan RAG (Retrieval-Augmented Generation)
- Menggunakan Gemini AI sebagai backbone
- Retrieve informasi dari 9 dokumen markdown
- Menampilkan sumber dokumen untuk transparansi
- Mendukung conversation history multi-turn

### 3. Questionnaires Terstruktur
- **Pretest**: 8 pertanyaan Likert 1-5
- **Posttest**: 8 pertanyaan Likert 1-5 (untuk pengukuran pre-post)
- **SUS**: 10 pertanyaan System Usability Scale dengan auto-scoring (0-100)

### 4. Data Export Komprehensif
- Format CSV dengan semua data terkumpul
- Include: Profil, Pretest, Posttest, SUS, Chat Log, Timestamps
- Include: Document sources untuk setiap chatbot response
- Siap untuk analisis statistik (ANCOVA, t-test, dll)

### 5. Interface Responsif
- Mobile-friendly design
- Tailwind CSS styling
- Dark/Light mode compatible
- Accessibility compliance (ARIA labels)

### 6. Backend dengan Validasi
- Express.js REST API
- CORS configuration
- Error handling komprehensif
- Input validation

---

## 📁 Struktur Proyek

```
TRIOKANDA_HIPERTENSI/
│
├── tensicare-frontend/              # React Frontend Application
│   ├── src/
│   │   ├── pages/                   # 6 step pages
│   │   │   ├── Step1_InformedConsent.tsx
│   │   │   ├── Step2_RespondentProfile.tsx
│   │   │   ├── Step3_Pretest.tsx
│   │   │   ├── Step4_Education.tsx
│   │   │   ├── Step5_PosttestSUS.tsx
│   │   │   └── Step6_Admin.tsx
│   │   ├── components/
│   │   │   └── ChatBot.tsx          # RAG Chatbot component
│   │   ├── utils/
│   │   │   ├── api.ts              # Axios API client
│   │   │   └── questionnaire.ts    # Questions + SUS calculator
│   │   ├── types/
│   │   │   └── index.ts            # TypeScript interfaces
│   │   ├── App.tsx                 # Main router
│   │   └── main.tsx                # Entry point
│   ├── dist/                        # Production build
│   ├── .env                         # Environment variables
│   ├── package.json
│   ├── tsconfig.json
│   └── README.md
│
├── tensicare-backend/               # Express Backend
│   ├── src/
│   │   ├── services/
│   │   │   ├── ChatbotRAGService.ts    # Gemini AI + RAG
│   │   │   └── KnowledgeBaseService.ts # KB loader
│   │   ├── routes/
│   │   │   └── chatbot.ts          # API endpoints
│   │   ├── config/
│   │   │   └── environment.ts      # Env validation
│   │   └── index.ts                # Express server
│   ├── knowledge_books/            # 9 markdown documents (1.2 MB)
│   ├── .env                        # Environment variables
│   ├── package.json
│   └── README.md
│
├── supabase/
│   └── schema.sql                  # PostgreSQL schema (9 tables)
│
├── .gitignore                      # Git ignore rules
├── .github/                        # GitHub workflows
├── .kiro/                          # Kiro IDE configuration
│
└── README.md                       # This file
```

---

## 🚀 Quick Start

### Prasyarat
- Node.js 18+ dan npm
- Port 3000 (backend) dan 5173 (frontend) tersedia
- Gemini API key (dari https://makersuite.google.com/app/apikey)

### Setup Backend (5 menit)

```bash
# 1. Masuk folder backend
cd tensicare-backend

# 2. Install dependencies
npm install

# 3. Konfigurasi .env (sudah disediakan)
# Edit .env dan sesuaikan GEMINI_API_KEY

# 4. Jalankan dev server
npm run dev

# Output: ✅ TensiCare Backend running at http://localhost:3000
```

### Setup Frontend (5 menit)

```bash
# 1. Masuk folder frontend
cd tensicare-frontend

# 2. Install dependencies
npm install

# 3. Konfigurasi .env (sudah disediakan)
# Edit .env jika diperlukan

# 4. Jalankan dev server
npm run dev

# Output: ✅ Running at http://localhost:5173
```

### Membuka Aplikasi

Buka browser dan akses: **http://localhost:5173**

Ikuti 6 langkah penelitian dari Step 1 hingga Step 6.

---

## 🔧 Teknologi yang Digunakan

### Frontend
- **Framework**: React 18.2.0 + TypeScript
- **Build Tool**: Vite 5.0.8
- **Styling**: Tailwind CSS 3.4.1
- **HTTP Client**: Axios 1.6.5
- **Dev Tools**: ESLint, Prettier

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Language**: TypeScript
- **AI Model**: Gemini API (Google)
- **Database**: Supabase (PostgreSQL)

### Database Schema (Supabase)
9 tables dengan relationships:
1. `informed_consent` - Persetujuan peserta
2. `respondent_profiles` - Profil responden (7 kovariat)
3. `questionnaire_responses` - Response individual
4. `questionnaire_summaries` - Summary scores
5. `chat_logs` - Chatbot conversations
6. `document_sources` - Document references
7. `research_sessions` - Session tracking
8. `admin_users` - Admin credentials
9. `export_logs` - Audit trail

### Infrastructure
- **API Gateway**: REST (Express.js)
- **Storage**: Supabase (PostgreSQL)
- **AI**: Gemini API (RAG backend)
- **Deployment Ready**: Docker support (optional)

---

## 📊 Database (Supabase)

### Koneksi Supabase

**URL:** https://srdfofrsgvkcgoqobedw.supabase.co

**Keys** (tersimpan di .env):
- `SUPABASE_ANON_KEY` - Untuk operasi frontend (read)
- `SUPABASE_SERVICE_ROLE_KEY` - Untuk operasi backend (write)

### Schema Overview

#### Table: `respondent_profiles` (7 Kovariat ANCOVA)
```sql
- respondent_code (PK)
- age: INTEGER
- gender: CHAR(1) -- M/F
- education: VARCHAR(50)
- occupation: VARCHAR(100)
- bp_medication: BOOLEAN
- bp_medication_duration: VARCHAR(50)
- comorbidity: VARCHAR(50)
```

#### Table: `questionnaire_responses`
```sql
- respondent_code (FK)
- questionnaire_type: VARCHAR -- pretest/posttest/sus
- question_id: VARCHAR
- answer: INTEGER (1-5)
- start_time, end_time: TIMESTAMP
```

#### Table: `chat_logs`
```sql
- respondent_code (FK)
- role: VARCHAR -- user/assistant
- content: TEXT
- message_timestamp: TIMESTAMP
```

Lihat detail lengkap di `supabase/schema.sql`

---

## 👨‍💻 Panduan Pengembang

### Struktur File Frontend

**Components:**
- `Step1_InformedConsent.tsx` - Informed consent form
- `Step2_RespondentProfile.tsx` - Profile form dengan 7 inputs
- `Step3_Pretest.tsx` - Pretest questions
- `Step4_Education.tsx` - Education modules + chatbot tab
- `Step5_PosttestSUS.tsx` - Posttest + SUS questions
- `Step6_Admin.tsx` - Admin dashboard dengan CSV export
- `ChatBot.tsx` - RAG chatbot interface

**Types:**
```typescript
interface ResearchParticipant {
  respondentCode: string;
  age: number;
  gender: 'M' | 'F';
  education: string;
  occupation: string;
  bpMedication: boolean;
  bpMedicationDuration: string;
  comorbidity: string;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  sources?: {
    title: string;
    source: string;
    relevanceSnippet: string;
  }[];
  timestamp: string;
}
```

### API Endpoints

**Health Check:**
```
GET /health
Response: { status: "ok", knowledgeBase: {...} }
```

**Chatbot:**
```
POST /api/chatbot/ask
Request: { message: string, conversationHistory: [] }
Response: { answer: string, sources: [...] }
```

**Knowledge Base:**
```
GET /api/chatbot/knowledge-base/stats
GET /api/chatbot/knowledge-base/documents
```

### Environment Variables

**Backend (.env):**
```
PORT=3000
NODE_ENV=development
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
GEMINI_API_KEY=...
ADMIN_PASSWORD=...
SESSION_SECRET=...
```

**Frontend (.env):**
```
VITE_API_URL=http://localhost:3000
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

### Build & Deployment

**Frontend Build:**
```bash
cd tensicare-frontend
npm run build
# Output: dist/ folder ready for deployment
```

**Backend Deployment:**
```bash
npm run build
npm start
```

---

## 📝 Catatan Keamanan

### Git Security
- ✅ `.env` files excluded in `.gitignore`
- ✅ No API keys committed to repository
- ✅ `.env.example` files provided as templates
- ✅ Supabase keys stored safely in environment

### Data Privacy
- Row Level Security (RLS) enabled in Supabase
- Research data securely stored in PostgreSQL
- API authentication ready for implementation
- Audit logs tracked in `export_logs` table

### Production Checklist
- [ ] Update Gemini API key
- [ ] Update Supabase credentials
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Enable RLS policies
- [ ] Set up backups
- [ ] Test all endpoints

---

## 📚 Dokumentasi Tambahan

| File | Deskripsi |
|------|-----------|
| `TENSICARE_COMPLETION_REPORT.md` | Laporan teknis lengkap |
| `PANDUAN_MEMULAI_CEPAT.md` | Panduan quick start (ID) |
| `VERIFIKASI_IMPLEMENTASI.md` | Verification checklist |
| `STATUS_PROYEK.md` | Project status summary |
| `tensicare-frontend/README.md` | Frontend documentation |
| `tensicare-backend/README.md` | Backend documentation |

---

## 🔄 Git Workflow

### Clone Repository
```bash
git clone https://github.com/snowypalter/TRIOKANDA_HIPERTENSI.git
cd TRIOKANDA_HIPERTENSI
```

### Setup Branches
```bash
# Main branch untuk production
git checkout main

# Development (opsional)
git checkout -b development
```

### Commit Workflow
```bash
# 1. Stage changes
git add .

# 2. Commit
git commit -m "feat: add feature description"

# 3. Push
git push -u origin main
```

---

## 📞 Support & Contact

### Tim Pengembang
- **GitHub**: https://github.com/snowypalter/TRIOKANDA_HIPERTENSI
- **Email**: kontak@tensicare.local (opsional)

### Laporan Issue
- Gunakan GitHub Issues untuk bug reports
- Gunakan GitHub Discussions untuk feature requests

---

## 📄 License

MIT License - Lihat file LICENSE untuk detail

---

## 🙏 Acknowledgments

- Institut Kesehatan Widya Dharma Husada Tangerang - Program Studi S1 Farmasi Klinik dan Komunitas
- Google Gemini API untuk AI backend
- Supabase untuk database infrastructure
- React ecosystem untuk frontend framework

---

## ✅ Project Status

| Komponen | Status | Versi |
|----------|--------|-------|
| Frontend | ✅ Production Ready | 1.0.0 |
| Backend | ✅ Production Ready | 1.0.0 |
| Database | ✅ Schema Ready | 1.0.0 |
| RAG Chatbot | ✅ Integrated | 1.0.0 |
| Documentation | ✅ Complete | 1.0.0 |

---

**Last Updated:** November 28, 2026  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

Siap untuk recruitment dan pengumpulan data penelitian! 🎉
