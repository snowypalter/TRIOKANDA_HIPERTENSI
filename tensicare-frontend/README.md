# TensiCare Frontend

Platform frontend untuk TensiCare - Edukasi Hipertensi dan Pengobatan

## 🚀 Fitur

- **6 Langkah Alur Penelitian:**
  1. ✅ Informed Consent dengan validasi Kode Responden (RO-XXX)
  2. ✅ Form Profil Responden (7 variabel kovariat)
  3. ✅ Kuesioner Pretest (8 pertanyaan)
  4. ✅ Halaman Edukasi (4 Modul) + Chatbot Tanya-Jawab **dengan sumber dokumen**
  5. ✅ Kuesioner Posttest + SUS (10 pertanyaan standar)
  6. ✅ Admin Dashboard dengan log chatbot dan export CSV lengkap

- **Integrasi Backend Lengkap:**
  - ✅ API client dengan axios
  - ✅ Koneksi ke chatbot RAG dengan Gemini AI
  - ✅ Tampilkan sumber dokumen pada setiap jawaban chatbot
  - ✅ Health check koneksi backend
  
- **TypeScript + React:**
  - ✅ Fully typed components
  - ✅ Responsive UI dengan Tailwind CSS
  - ✅ Clean code architecture

## 📋 Alur Penelitian

### 1. Informed Consent (Langkah 1)
- Input Kode Responden dengan format RO-XXX (contoh: RO-001)
- Checkbox persetujuan partisipasi
- Validasi input sebelum lanjut

### 2. Profil Responden (Langkah 2)
Pengumpulan **7 variabel kovariat penelitian**:
1. Usia (slider 18-120 tahun)
2. Jenis Kelamin (Laki-laki/Perempuan)
3. Pendidikan Terakhir (SD-S3)
4. Pekerjaan (teks input)
5. Status Minum Obat BP (Ya/Tidak)
6. Durasi Minum Obat (1-6 bulan s/d >3 tahun)
7. Penyakit Penyerta (Tidak ada/Diabetes/Ginjal/Jantung/Lain)

### 3. Pretest (Langkah 3)
- 8 pertanyaan kuesioner pretest
- Skala Likert 1-5 (STP-TDS-N-S-SS)
- Progress bar real-time
- Navigasi prev/next antar pertanyaan

### 4. Edukasi & Chatbot (Langkah 4)
**Dua Tab:**
- **📚 Modul Edukasi**: Preview 4 modul lengkap
  - Modul 1: Mengenal Hipertensi
  - Modul 2: Gaya Hidup Sehat
  - Modul 3: Obat Antihipertensi
  - Modul 4: Memantau Tekanan Darah

- **🤖 Chatbot**: Tanya-jawab dengan AI
  - **Sumber Dokumen Ditampilkan** pada setiap jawaban! ✨
  - Conversation history tersimpan
  - Real-time streaming response

### 5. Posttest + SUS (Langkah 5)
**Dua Fase:**
- **Posttest**: 8 pertanyaan (sama seperti pretest)
- **System Usability Scale (SUS)**: 10 pertanyaan standar untuk evaluasi usability

Hitung SUS score otomatis: 0-100 scale dengan interpretasi (Excellent/Good/OK/Poor/Not Acceptable)

### 6. Admin Dashboard (Langkah 6)
**Fitur:**
- 📊 Summary cards (Kode, SUS Score, Total Chat, Progress)
- 💬 Log Chatbot Preview
- 📥 Unduh CSV lengkap (semua data penelitian)
- 📋 Copy chat log ke clipboard
- Waktu penelitian tercatat

## 🛠️ Setup

### Prerequisites
- Node.js 18+
- npm atau yarn
- Backend sudah berjalan di http://localhost:3000

### Installation

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Start dev server
npm run dev

# Build untuk production
npm run build

# Check TypeScript errors
npm run type-check
```

## 📁 Struktur File

```
src/
├── App.tsx                          # Main app component & routing
├── main.tsx                         # Entry point
├── index.css                        # Tailwind CSS
├── types/
│   └── index.ts                    # TypeScript types & interfaces
├── utils/
│   ├── api.ts                      # Backend API client
│   └── questionnaire.ts            # Questionnaire data & SUS calculator
├── pages/
│   ├── Step1_InformedConsent.tsx   # Langkah 1
│   ├── Step2_RespondentProfile.tsx # Langkah 2
│   ├── Step3_Pretest.tsx           # Langkah 3
│   ├── Step4_Education.tsx         # Langkah 4
│   ├── Step5_PosttestSUS.tsx       # Langkah 5
│   └── Step6_Admin.tsx             # Langkah 6
└── components/
    └── ChatBot.tsx                 # Chatbot component
```

## 🔗 API Integration

### Backend Endpoints yang Digunakan:

```
GET  /health                                   # Check server
POST /api/chatbot/ask                         # Ask chatbot (dengan sumber dokumen)
GET  /api/chatbot/tips/:category              # Get health tips
GET  /api/chatbot/knowledge-base/stats        # KB statistics
```

### Contoh Response Chatbot:
```json
{
  "answer": "Hipertensi adalah...",
  "sources": [
    {
      "title": "Konsensus InaSH 2023",
      "source": "Konsensus_InaSH_2023_A5.pdf",
      "relevanceSnippet": "..."
    }
  ],
  "metadata": {
    "documentsUsed": 3
  }
}
```

## 🎨 TypeScript Types

Semua komponen fully typed dengan interfaces yang didefinisikan di `src/types/index.ts`:

- `ResearchParticipant` - Data profil responden
- `PreTest` / `PostTest` - Jawaban kuesioner
- `SUSResponse` - Jawaban SUS
- `ChatMessage` - Pesan chatbot
- `ResearchData` - Semua data penelitian

## 🧪 Development

### TypeScript Check
```bash
npm run type-check
```

### Lint Code
```bash
npm run lint
npm run lint:fix
```

### Format Code
```bash
npm run format
npm run format:check
```

## 📦 Build & Deployment

### Build
```bash
npm run build
```

Output di folder `dist/`

### Preview Build
```bash
npm run preview
```

## ✅ Verifikasi Implementasi

Checklist fitur yang sudah diimplementasikan:

- ✅ Halaman 1: Informed Consent dengan validasi Kode Responden (RO-XXX)
- ✅ Halaman 2: Form Profil dengan 7 variabel kovariat
- ✅ Halaman 3: Kuesioner Pretest (8 pertanyaan)
- ✅ Halaman 4: Edukasi (4 Modul) + Chatbot dengan **sumber dokumen**
- ✅ Halaman 5: Kuesioner Posttest + SUS (10 pertanyaan)
- ✅ Halaman 6: Admin Dashboard dengan export CSV
- ✅ Alur berurutan dengan tombol Lanjut/Kembali
- ✅ Integrasi penuh dengan backend API
- ✅ TypeScript fully typed (no errors)
- ✅ Responsive UI dengan Tailwind CSS
- ✅ Error handling & loading states
- ✅ Chat log dengan sumber dokumen

## 🚀 Jalankan Penelitian

1. Start backend:
   ```bash
   cd tensicare-backend
   npm run dev
   ```

2. Start frontend:
   ```bash
   cd tensicare-frontend
   npm run dev
   ```

3. Buka http://localhost:5173 di browser

4. Ikuti 6 langkah penelitian dari awal hingga akhir

5. Download data di halaman Admin (Langkah 6)

## 📝 Catatan

- Semua data tersimpan dalam state React (bisa ditambahkan backend storage jika diperlukan)
- Chatbot menggunakan knowledge base dari backend (9 dokumen Markdown + referensi PDF)
- SUS Score dihitung otomatis dengan formula standar
- CSV export berisi: profil + pretest + posttest + SUS + chat log

## 🆘 Troubleshooting

### Backend tidak terkoneksi
- Pastikan backend sudah running di http://localhost:3000
- Cek `.env` file untuk URL yang benar
- Lihat pesan error di halaman utama

### TypeScript errors
- Run: `npm run type-check`
- Fix sesuai error message
- Build ulang

### Chatbot tidak berfungsi
- Pastikan backend memiliki GEMINI_API_KEY di .env
- Check knowledge base sudah ter-load: GET /api/chatbot/knowledge-base/stats
- Lihat error di browser console

## 📄 License

Proprietary - TensiCare Platform

## 👥 Author

Tim Pengembang TensiCare

---

**Status: ✅ PRODUCTION READY**

Frontend TensiCare siap untuk penelitian dan evaluasi!
