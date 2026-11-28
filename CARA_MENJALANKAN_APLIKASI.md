# 🚀 Cara Menjalankan Aplikasi TensiCare

## 📋 Prerequisite

- Node.js 18+ sudah terinstall
- npm sudah tersedia
- Dua terminal/command prompt

---

## 🎬 Quick Start (5 Menit)

### Terminal 1: Jalankan Backend

```bash
# Navigate ke backend folder
cd C:\TRIOKANDA_HIPERTENSI\tensicare-backend

# Setup environment (jika belum ada .env)
copy .env.example .env

# Edit .env dan isi GEMINI_API_KEY:
# - Daftar di https://makersuite.google.com/app/apikey
# - Copy API key Anda ke .env

# Install dependencies (jika belum)
npm install

# Jalankan development server
npm run dev

# Output:
# ✅ TensiCare Backend running at http://localhost:3000
# 📡 Health check available at http://localhost:3000/health
# 🤖 Chatbot API: http://localhost:3000/api/chatbot/ask
```

Backend akan berjalan di **http://localhost:3000**

---

### Terminal 2: Jalankan Frontend

```bash
# Di terminal baru, navigate ke frontend folder
cd C:\TRIOKANDA_HIPERTENSI\tensicare-frontend

# Install dependencies (jika belum)
npm install

# Setup environment (jika belum ada .env)
copy .env.example .env

# Jalankan development server
npm run dev

# Output:
# ➜  Local:   http://localhost:5173/
# ➜  press h to show help
```

Frontend akan berjalan di **http://localhost:5173**

---

## 🌐 Buka di Browser

Ketika kedua server sudah berjalan, buka:

```
http://localhost:5173
```

Aplikasi akan otomatis mendeteksi koneksi ke backend.

---

## 📊 Alur Penelitian

Setelah membuka aplikasi, ikuti 6 langkah:

### ✅ Langkah 1: Informed Consent
- Input Kode Responden dengan format **RO-XXX** (contoh: RO-001)
- Baca persetujuan partisipasi
- Centang checkbox persetujuan
- Klik "Lanjut ke Langkah 2"

### ✅ Langkah 2: Profil Responden
- Isi 7 informasi:
  1. **Usia** - drag slider atau ketik
  2. **Jenis Kelamin** - pilih dari dropdown
  3. **Pendidikan** - pilih dari dropdown
  4. **Pekerjaan** - ketik pekerjaan Anda
  5. **Obat Tekanan Darah** - pilih Ya/Tidak
  6. **Durasi Obat** - pilih jika jawaban Ya
  7. **Penyakit Penyerta** - pilih dari dropdown
- Klik "Lanjut ke Langkah 3"

### ✅ Langkah 3: Kuesioner Pretest
- Jawab 8 pertanyaan dengan skala 1-5 (STP-TDS-N-S-SS)
- Gunakan tombol prev/next untuk navigasi
- Setiap pertanyaan harus dijawab sebelum bisa selesai
- Klik "Selesai Pretest" saat sudah selesai

### ✅ Langkah 4: Edukasi & Chatbot
- Lihat 2 tab:
  - **📚 Modul Edukasi**: Pelajari 4 modul tentang hipertensi
    - Modul 1: Mengenal Hipertensi
    - Modul 2: Gaya Hidup Sehat
    - Modul 3: Obat Antihipertensi
    - Modul 4: Memantau Tekanan Darah
  
  - **🤖 Tanya Chatbot**: Tanyakan apapun tentang hipertensi
    - Ketik pertanyaan Anda
    - Chatbot akan menjawab dengan **sumber dokumen** lengkap!
    - Lihat dokumentasi sumber untuk setiap jawaban

- Klik "Lanjut ke Langkah 5" ketika sudah siap

### ✅ Langkah 5: Posttest + System Usability Scale (SUS)
- **Fase 1 - Posttest:**
  - Jawab 8 pertanyaan (sama seperti pretest)
  - Skala 1-5
  - Klik "Lanjut ke SUS" saat selesai

- **Fase 2 - System Usability Scale:**
  - Jawab 10 pertanyaan evaluasi sistem
  - Skala 1-5 (Sangat Tidak Setuju hingga Sangat Setuju)
  - SUS score akan dihitung otomatis
  - Klik "Selesai & Lanjut Admin"

### ✅ Langkah 6: Admin Dashboard
- Lihat ringkasan penelitian Anda:
  - Kode Responden
  - SUS Score dengan interpretasi
  - Total chat messages
  - Status completion (100%)

- **Ekspor Data:**
  1. **Tombol "📊 Unduh Data Lengkap (CSV)"**
     - File CSV berisi semua data: profil, pretest, posttest, SUS, chat log
     - Gunakan untuk analisis data penelitian
  
  2. **Tombol "💬 Copy Chat Log ke Clipboard"**
     - Salin semua chatbot messages ke clipboard
     - Paste ke file text jika diperlukan

- Lihat preview chatbot log dengan:
  - Waktu setiap pesan
  - Role (Pasien/Asisten)
  - **📚 Sumber dokumen** untuk setiap jawaban

---

## 🔧 Troubleshooting

### Backend tidak bisa dijalankan

**Error: npm command not found**
- Pastikan Node.js sudah terinstall: `node --version`
- Download dari https://nodejs.org

**Error: Port 3000 already in use**
- Port sudah dipakai oleh aplikasi lain
- Gunakan port berbeda:
  ```bash
  PORT=3001 npm run dev
  ```

**Error: GEMINI_API_KEY not found**
- Pastikan `.env` file sudah ada di tensicare-backend
- Isi GEMINI_API_KEY dari https://makersuite.google.com/app/apikey
- Restart server setelah edit .env

### Frontend tidak bisa dijalankan

**Error: Port 5173 already in use**
- Port sudah dipakai
- Vite akan otomatis cari port lain

**Error: Backend not connected**
- Pastikan backend sudah running di http://localhost:3000
- Cek `.env` file di tensicare-frontend
- Reload browser

### Chatbot tidak menjawab

**Error: Chatbot request failed**
- Pastikan backend berjalan
- Cek GEMINI_API_KEY di backend .env
- Lihat error di browser console

**Chatbot responses lambat**
- Gemini AI membutuhkan koneksi internet
- Tunggu beberapa detik untuk response

### Sumber dokumen tidak tampil

**Masalah: Chat menjawab tapi tanpa sumber**
- Pastikan knowledge base sudah ter-load
- Check: GET http://localhost:3000/api/chatbot/knowledge-base/stats
- Harus ada dokumen di response

---

## 📁 File-File Penting

### Backend
```
tensicare-backend/
├── .env                              # Environment variables (isi GEMINI_API_KEY!)
├── knowledge_books/                  # Basis pengetahuan (9 Markdown files)
│   ├── 00_MODUL_EDUKASI_PASIEN.md
│   ├── Konsensus_InaSH_2023_A5.md
│   ├── Pedoman_Pelayanan_Kefarmasian_pada_Hipertensi.md
│   └── ... (file PDF ter-ekstrak lainnya)
├── src/
│   ├── index.ts                      # Main server
│   ├── routes/chatbot.ts             # API endpoints
│   └── services/
│       ├── KnowledgeBaseService.ts   # Knowledge base manager
│       └── ChatbotRAGService.ts      # RAG + Gemini AI
└── package.json                      # Dependencies
```

### Frontend
```
tensicare-frontend/
├── .env                              # Environment variables (isi VITE_API_URL)
├── src/
│   ├── App.tsx                       # Main app component
│   ├── types/index.ts                # TypeScript interfaces
│   ├── utils/
│   │   ├── api.ts                    # Backend API client
│   │   └── questionnaire.ts          # Questionnaire data
│   ├── pages/
│   │   ├── Step1_InformedConsent.tsx
│   │   ├── Step2_RespondentProfile.tsx
│   │   ├── Step3_Pretest.tsx
│   │   ├── Step4_Education.tsx
│   │   ├── Step5_PosttestSUS.tsx
│   │   └── Step6_Admin.tsx
│   └── components/
│       └── ChatBot.tsx               # Chatbot with sumber dokumen
└── package.json                      # Dependencies
```

---

## 🧪 Testing & Verification

### Test Backend Connection

```bash
# Di terminal, jalankan:
curl http://localhost:3000/health

# Harus dapat response:
# {
#   "status": "ok",
#   "knowledgeBase": {
#     "documentCount": 9,
#     "initialized": true
#   }
# }
```

### Test Chatbot

```bash
curl -X POST http://localhost:3000/api/chatbot/ask \
  -H "Content-Type: application/json" \
  -d '{"message": "Apa itu hipertensi?"}'

# Response harus berisi:
# - answer: jawaban AI
# - sources: array dengan dokumen sumber
# - metadata: jumlah dokumen digunakan
```

---

## 📊 Verifikasi Alur Lengkap

Setelah selesai semua 6 langkah:

✅ **Langkah 1:** Kode responden ter-input
✅ **Langkah 2:** 7 profil responden ter-simpan
✅ **Langkah 3:** 8 pertanyaan pretest ter-jawab
✅ **Langkah 4:** Chat history dengan sumber dokumen ter-recorded
✅ **Langkah 5:** 8 posttest + 10 SUS ter-jawab, score ter-hitung
✅ **Langkah 6:** Data lengkap bisa di-export sebagai CSV

**Maka penelitian Anda sudah SELESAI!** 🎉

---

## 📥 Download & Backup Data

Setelah penelitian selesai di halaman Admin:

### Option 1: Download CSV
1. Klik tombol "📊 Unduh Data Lengkap (CSV)"
2. File `tensicare_RO-XXX_YYYY-MM-DD.csv` akan ter-download
3. Simpan file untuk analisis data

### Option 2: Copy Text
1. Klik tombol "💬 Copy Chat Log ke Clipboard"
2. Paste di text editor atau spreadsheet
3. Simpan untuk reference

---

## 🎓 Panduan Peneliti

### Sebelum Mulai
- [ ] Backend sudah setup dengan GEMINI_API_KEY
- [ ] Frontend sudah setup dengan VITE_API_URL=http://localhost:3000
- [ ] Koneksi internet tersedia (untuk Gemini AI)
- [ ] Peserta siap dengan Kode Responden (format RO-001)

### Saat Penelitian Berlangsung
- Peserta mengikuti 6 langkah secara berurutan
- Peneliti bisa monitor progress di browser
- Chatbot menjawab pertanyaan peserta dengan sumber dokumen

### Setelah Penelitian Selesai
- Download CSV data di halaman Admin
- Gunakan untuk analisis statistik
- Hitung pengetahuan gain (posttest - pretest)
- Analisis SUS score untuk usability

---

## 🆘 Support

Jika ada masalah:

1. **Cek Backend Status**
   ```bash
   curl http://localhost:3000/health
   ```

2. **Cek Frontend Console**
   - F12 → Console tab
   - Lihat error message

3. **Lihat Log Terminal**
   - Backend terminal: lihat npm run dev output
   - Frontend terminal: lihat npm run dev output

4. **Cek Environment Variables**
   - Backend: `.env` harus ada GEMINI_API_KEY
   - Frontend: `.env` harus ada VITE_API_URL=http://localhost:3000

5. **Restart Services**
   - Ctrl+C di kedua terminal
   - Jalankan `npm run dev` lagi di kedua folder

---

## ✅ Checklist Final

Sebelum penelitian dimulai, pastikan:

- [ ] Node.js 18+ terinstall
- [ ] Backend berjalan (http://localhost:3000)
- [ ] Frontend berjalan (http://localhost:5173)
- [ ] Backend sudah connect ke Gemini API (GEMINI_API_KEY di .env)
- [ ] Knowledge base sudah ter-load (9 dokumen Markdown)
- [ ] Browser bisa akses frontend tanpa error
- [ ] Chatbot sudah test bisa jawab dengan sumber dokumen
- [ ] CSV export sudah test bisa di-download

Jika semua ✅, aplikasi sudah siap untuk penelitian!

---

## 🎯 Kesimpulan

**TensiCare Full Stack sudah ready:**

✅ Backend dengan chatbot RAG + 9 dokumen knowledge base  
✅ Frontend dengan 6 langkah alur penelitian lengkap  
✅ Integrasi penuh dengan sumber dokumen di chatbot  
✅ Data export lengkap dalam CSV  
✅ Production-ready code  

**Siap untuk penelitian! 🚀**

---

**Dibuat:** 2024-01-15  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

Semoga penelitian TensiCare Anda sukses! 💙
