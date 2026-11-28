# 🚀 Panduan Memulai Cepat TensiCare

**Status:** ✅ Siap untuk Produksi  
**Tanggal:** 28 November 2026

---

## 📌 Persyaratan Sistem

- Node.js versi 18+
- npm atau yarn
- Port 3000 (backend) dan 5173 (frontend) tersedia
- Kunci Gemini API (untuk chatbot)

---

## 🔧 Setup Backend (5 Menit)

```bash
# 1. Masuk folder backend
cd tensicare-backend

# 2. Install dependensi
npm install

# 3. Buat file .env
cp .env.example .env

# 4. Edit .env dan tambahkan Gemini API key
# GEMINI_API_KEY=your-api-key-here

# 5. Jalankan server
npm run dev

# Output yang diharapkan:
# ✅ TensiCare Backend running at http://localhost:3000
# 📡 Health check: http://localhost:3000/health
# 🤖 Chatbot API: http://localhost:3000/api/chatbot/ask
# 📚 Knowledge Base: http://localhost:3000/api/chatbot/knowledge-base/stats
```

**Verifikasi Backend:**
```bash
# Buka browser atau gunakan curl
curl http://localhost:3000/health

# Response:
# {
#   "status": "ok",
#   "timestamp": "2026-11-28T10:30:00.000Z",
#   "knowledgeBase": {
#     "documentCount": 9,
#     "totalCharacters": 1200000,
#     "initialized": true
#   }
# }
```

---

## 🔧 Setup Frontend (5 Menit)

```bash
# 1. Masuk folder frontend
cd tensicare-frontend

# 2. Install dependensi
npm install

# 3. Buat file .env
cp .env.example .env

# 4. Verifikasi isi .env:
# VITE_API_URL=http://localhost:3000

# 5. Jalankan dev server
npm run dev

# Output yang diharapkan:
# VITE v5.0.8 ready in 234 ms
# ➜  Local:   http://localhost:5173/
# ➜  press h to show help
```

**Buka di Browser:**
- Frontend: http://localhost:5173
- Backend Health: http://localhost:3000/health

---

## 📋 Alur 6 Langkah Penelitian

### Langkah 1: Informed Consent
✅ Masukkan Kode Responden (format: RO-001, RO-002, dst)  
✅ Baca persetujuan penelitian  
✅ Centang kotak persetujuan  
✅ Klik "Lanjut ke Langkah 2"

### Langkah 2: Profil Responden
✅ Isi 7 data kovariat:
- Usia (tahun)
- Jenis Kelamin (Laki-laki/Perempuan)
- Pendidikan (SD/SMP/SMA/S1/S2/S3)
- Pekerjaan
- Minum Obat Tekanan Darah? (Ya/Tidak)
- Durasi Minum Obat (1-6 bulan/6-12 bulan/1-3 tahun/>3 tahun)
- Penyakit Penyerta (Tidak ada/Diabetes/Ginjal/Lain)

✅ Klik "Lanjut ke Langkah 3"

### Langkah 3: Pretest
✅ Jawab 8 pertanyaan dengan skala Likert 1-5  
✅ Gunakan tombol "Prev/Next" untuk navigasi  
✅ Lihat progress di atas  
✅ Klik "Lanjut ke Langkah 4" setelah selesai

### Langkah 4: Edukasi + Chatbot
#### Tab 1: Modul Edukasi
✅ Lihat preview 4 modul:
1. Pemahaman Hipertensi
2. Faktor Risiko & Pencegahan
3. Obat Antihipertensi
4. Gaya Hidup Sehat

#### Tab 2: Chatbot
✅ Ketik pertanyaan tentang hipertensi  
✅ Lihat jawaban dari AI dengan sumber dokumen  
✅ Lakukan percakapan sebanyak mungkin (minimal 1)  
✅ Klik "Lanjut ke Langkah 5"

**Contoh Pertanyaan:**
- "Apa itu hipertensi?"
- "Bagaimana cara menurunkan tekanan darah?"
- "Obat apa yang aman untuk hipertensi?"
- "Apa saja faktor risiko hipertensi?"

### Langkah 5: Posttest + SUS
#### Fase 1: Posttest
✅ Jawab 8 pertanyaan (sama seperti pretest)

#### Fase 2: System Usability Scale (SUS)
✅ Jawab 10 pertanyaan tentang kemudahan platform  
✅ Skala: 1-5 (Sangat Tidak Setuju - Sangat Setuju)  
✅ Sistem otomatis menghitung Skor SUS  
✅ Klik "Lanjut ke Langkah 6"

**Skor SUS Interpretasi:**
- 68+: Usability Sangat Baik (Above Average)
- 50-68: Usability Rata-rata (Average)
- <50: Usability Kurang Baik (Below Average)

### Langkah 6: Admin Dashboard
✅ Lihat ringkasan data:
- Kode responden
- Skor SUS dan interpretasi
- Total pesan chatbot
- Status penyelesaian

✅ **Unduh Data (CSV)**
Berisi:
- Profil responden (7 kovariat)
- Jawaban pretest (8 pertanyaan)
- Jawaban posttest (8 pertanyaan)
- Skor dan jawaban SUS (10 pertanyaan)
- Log chatbot lengkap dengan sumber dokumen

✅ **Copy Chat Log ke Clipboard**
Untuk share atau analisis lebih lanjut

✅ **Lihat Preview Chat Log**
Scroll untuk melihat semua pesan dengan sumber dokumen

---

## 📊 Data yang Dikumpulkan

### Profil Responden (7 Data)
```
Kode Responden: RO-001
Usia: 45 tahun
Jenis Kelamin: Laki-laki
Pendidikan: S1
Pekerjaan: Pegawai Swasta
Minum Obat TD: Ya
Durasi Minum Obat: 1-3 tahun
Penyakit Penyerta: Diabetes
```

### Pretest & Posttest (masing-masing 8 pertanyaan)
```
Pertanyaan 1: Jawaban (1-5)
Pertanyaan 2: Jawaban (1-5)
...
Pertanyaan 8: Jawaban (1-5)
```

### SUS - System Usability Scale (10 pertanyaan)
```
SUS Score: 72.5
Interpretasi: Above Average
Pertanyaan 1-10: Jawaban (1-5)
```

### Chat Log
```
Waktu: 10:35:00
Pengguna: "Apa itu hipertensi?"
AI: "Hipertensi adalah..."
Sumber: 4_Hipertensi.md
```

---

## 🧪 Testing & Verifikasi

### Test Koneksi Backend
```bash
# Terminal 1: Jalankan backend
cd tensicare-backend
npm run dev

# Terminal 2: Verifikasi
curl http://localhost:3000/health
# Harus return JSON dengan status "ok"
```

### Test Build Frontend
```bash
# Terminal 3: Build frontend
cd tensicare-frontend
npm run build

# Output yang diharapkan:
# dist/index.html                    XXX B
# dist/assets/index-XXX.js          XXX kB
# dist/assets/index-XXX.css         XXX kB
```

### Test Alur Lengkap
1. Frontend: http://localhost:5173
2. Ikuti semua 6 langkah
3. Download CSV di Langkah 6
4. Verifikasi CSV berisi semua data
5. Lihat chat log dengan sumber dokumen

---

## 🐛 Troubleshooting

### "Backend tidak terkoneksi" di Frontend
**Solusi:**
```bash
# 1. Pastikan backend running
cd tensicare-backend
npm run dev

# 2. Verifikasi port 3000
netstat -an | findstr 3000

# 3. Jika tidak ada, ubah port di backend .env
PORT=3001

# 4. Update frontend .env
VITE_API_URL=http://localhost:3001

# 5. Refresh browser
```

### Chatbot tidak menjawab
**Solusi:**
```bash
# 1. Verifikasi Gemini API key
cat .env  # Lihat GEMINI_API_KEY

# 2. Cek knowledge base sudah loaded
curl http://localhost:3000/api/chatbot/knowledge-base/stats

# 3. Lihat backend logs untuk error
npm run dev  # Lihat console output
```

### Build Frontend Error
**Solusi:**
```bash
# 1. Clear cache dan reinstall
rm -r node_modules package-lock.json
npm install

# 2. Clear Vite cache
rm -r .vite

# 3. Run build lagi
npm run build
```

### CSV export kosong
**Solusi:**
- Pastikan semua 6 langkah sudah diselesaikan
- Minimal ada 1 pertanyaan chatbot yang dijawab
- Semua form sudah diisi

---

## 📁 Lokasi File Penting

```
c:\TRIOKANDA_HIPERTENSI\
├── tensicare-backend\
│   ├── src\
│   │   └── index.ts           # Main server
│   ├── knowledge_books\       # 9 dokumen pengetahuan
│   ├── .env                   # Konfigurasi (Gemini API key)
│   └── package.json
│
├── tensicare-frontend\
│   ├── src\
│   │   ├── App.tsx            # Main router
│   │   ├── pages\             # 6 langkah
│   │   ├── components\        # Chatbot
│   │   ├── utils\             # API + Questionnaire
│   │   └── types\             # TypeScript types
│   ├── .env                   # Konfigurasi API URL
│   ├── dist\                  # Build output
│   └── package.json
│
└── TENSICARE_COMPLETION_REPORT.md  # Laporan lengkap
```

---

## 🎯 Fitur Utama

✅ **6 Langkah Berurutan**
- Informed Consent → Profil → Pretest → Edukasi+Chat → Posttest+SUS → Admin

✅ **Chatbot dengan Sumber Dokumen**
- Jawaban dari AI
- Menampilkan file dokumen + snippet relevan
- Berbasis 9 dokumen markdown (1.2 MB)

✅ **Questionnaire Lengkap**
- Pretest: 8 pertanyaan (Likert 1-5)
- Posttest: 8 pertanyaan (Likert 1-5)
- SUS: 10 pertanyaan (Likert 1-5) dengan auto-scoring

✅ **Export Data Komprehensif**
- CSV format
- Berisi semua data: profil, pretest, posttest, SUS, chat log
- Siap untuk analisis statistik

✅ **UI Responsif**
- Mobile-friendly
- Dark/Light mode compatible
- Validasi real-time

---

## 📞 Bantuan

### Docs & References
- **Frontend README:** `tensicare-frontend/README.md`
- **Backend README:** `tensicare-backend/README.md`
- **Laporan Lengkap:** `TENSICARE_COMPLETION_REPORT.md`
- **Environment Guide:** `ENVIRONMENT.md` (di masing-masing folder)

### Quick Links
- Backend Health: http://localhost:3000/health
- Frontend: http://localhost:5173
- API Docs: Backend routes di `src/routes/chatbot.ts`

---

## ✅ Checklist Sebelum Penelitian

- [ ] Backend running di port 3000
- [ ] Frontend running di port 5173
- [ ] Health check `/health` responsif
- [ ] Chatbot bisa menjawab pertanyaan
- [ ] CSV export berisi semua data
- [ ] Tested dengan 1 responden dummy
- [ ] Nomor responden dimulai dari RO-001
- [ ] All 6 steps bisa diselesaikan

---

## 🎓 Contoh Data Lengkap

**Responden:** RO-001  
**Usia:** 45 tahun  
**Jenis Kelamin:** Laki-laki  
**Pendidikan:** S1  
**Pekerjaan:** Pegawai Swasta  
**Minum Obat TD:** Ya (1-3 tahun)  
**Penyakit Penyerta:** Diabetes  

**Pretest Score:** 28/40  
**Posttest Score:** 35/40  
**Knowledge Gain:** +7 poin (20% peningkatan)  

**SUS Score:** 72.5  
**SUS Interpretation:** Above Average  
**Usability:** Platform mudah digunakan  

**Total Percakapan Chatbot:** 15 pesan  
**Durasi Penelitian:** 75 menit  

**CSV Export:** `tensicare_RO-001_2026-11-28.csv` (5 KB)

---

## 🚀 Deploy ke Production (Optional)

```bash
# 1. Build frontend
cd tensicare-frontend
npm run build

# 2. Upload dist/ ke hosting (Vercel, Netlify, dll)

# 3. Deploy backend ke server (Heroku, Railway, dll)
# Pastikan PORT dan GEMINI_API_KEY di environment

# 4. Update VITE_API_URL di frontend ke production backend URL
```

---

**Selamat! TensiCare siap digunakan untuk penelitian Anda. 🎉**

Jika ada pertanyaan, lihat file dokumentasi lengkap di root project.

---

**Tanggal:** 28 November 2026  
**Status:** ✅ Production Ready  
**Versi:** 1.0
