# TensiCare Platform

Aplikasi web edukasi obat antihipertensi untuk meningkatkan pengetahuan pasien hipertensi tentang penggunaan obat antihipertensi di lingkungan Puskesmas.

## Deskripsi

**TensiCare** adalah platform edukasi kesehatan interaktif yang dirancang khusus untuk pasien hipertensi dan tenaga kesehatan di Puskesmas. Platform ini menyediakan:

- **Materi Edukasi Terstruktur**: 4 modul pembelajaran tentang hipertensi dan penggunaan obat antihipertensi
- **Chatbot AI Berbasis RAG**: Sistem tanya-jawab berdasarkan materi tervalidasi (Retrieval-Augmented Generation)
- **Deteksi Gejala Darurat**: Pendeteksian otomatis dan rujukan untuk kondisi kesehatan kritis
- **Kuesioner Terukur**: SUS (System Usability Scale), Pretest, dan Posttest untuk evaluasi pembelajaran
- **Dashboard Admin**: Interface untuk melihat log interaksi dan mengekspor data penelitian
- **Desain Aksesibel**: Antarmuka ramah untuk pengguna lansia dengan font besar, kontras tinggi, dan navigasi sederhana

## Tim Pengembang

**Program Studi**: S1 Farmasi Klinis dan Komunitas

**Peneliti**:
- Andika Bella Pratama Putra
- Nur Abdullah Kholiq
- Syahrul Ramdhani

**Pembimbing**:
- apt. Nur Afni Syariah Nasar, M.Farm
- Nurihardiyanti, M.Farm

## Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- React Router (navigation)
- Axios (HTTP client)

### Backend
- Node.js + Express.js
- TypeScript
- Supabase PostgreSQL (database)
- Google Gemini API (chatbot AI)
- JWT (authentication)

### Infrastructure
- Vercel (frontend hosting)
- Railway / Render (backend hosting)
- Supabase (database hosting)

## Struktur Project

```
tensicare-platform/
├── tensicare-frontend/      # React + Vite frontend
│   ├── src/
│   ├── public/
│   ├── .env.example
│   └── README.md
├── tensicare-backend/       # Express.js backend
│   ├── src/
│   ├── .env.example
│   └── README.md
└── README.md                # File ini
```

## Quick Start

### Frontend

```bash
cd tensicare-frontend
npm install
cp .env.example .env.local
npm run dev
```

Akses di `http://localhost:5173`

### Backend

```bash
cd tensicare-backend
npm install
cp .env.example .env
npm run dev
```

Server berjalan di `http://localhost:3000`

## Fitur Utama

### 1. Halaman Beranda
- Pengenalan TensiCare
- Informasi singkat tentang hipertensi
- Navigasi ke modul materi, chatbot, dan kuesioner

### 2. Informed Consent
- Persetujuan tertulis sebelum penggunaan platform
- Privasi dan keamanan data terjamin
- Generate anonymous responden code (RO-001, RO-002, etc)

### 3. Form Profil Responden
- Pengumpulan data demografis untuk analisis ANCOVA
- Usia, jenis kelamin, pendidikan, lama diagnosis
- Jenis obat antihipertensi yang diminum
- Kemampuan smartphone

### 4. Materi Edukasi (4 Modul)
- **Modul 1**: Mengenal Hipertensi
- **Modul 2**: Aturan Pakai Obat (ACEi, ARB, CCB, Diuretik)
- **Modul 3**: Efek Samping Obat
- **Modul 4**: Kepatuhan dan Gaya Hidup

### 5. Chatbot
- Tanya-jawab berbasis AI dengan konteks materi
- Emergency keyword detection
- Chat history
- Medical disclaimer

### 6. Kuesioner
- **SUS**: 10 pertanyaan skala Likert 1-5
- **Pretest**: Multiple choice sebelum pembelajaran
- **Posttest**: Multiple choice setelah pembelajaran
- Scoring otomatis dan perbandingan hasil

### 7. Admin Dashboard
- Login dengan password
- Lihat log interaksi chatbot
- Lihat data kuesioner
- Export data ke CSV

## Alur Pengguna Umum

1. Buka aplikasi → Halaman Beranda
2. Baca informed consent → Setuju & dapatkan Responden Code
3. Isi form profil (usia, pendidikan, dll)
4. Baca 4 modul materi edukasi
5. Tanya-jawab dengan chatbot
6. Isi SUS survey (usability)
7. Isi Pretest (pengetahuan awal)
8. Isi Posttest (pengetahuan akhir)
9. Lihat hasil perbandingan Pretest vs Posttest

## Deployment

### Frontend ke Vercel
```bash
# Push ke GitHub
git push origin main

# Di Vercel:
# 1. Import GitHub repository
# 2. Set environment variables (VITE_API_URL)
# 3. Deploy
```

### Backend ke Railway / Render
```bash
# Push ke GitHub
git push origin main

# Di Railway / Render:
# 1. Import GitHub repository
# 2. Set environment variables (.env values)
# 3. Deploy
```

## Dokumentasi Lengkap

- **Frontend**: Lihat `tensicare-frontend/README.md`
- **Backend**: Lihat `tensicare-backend/README.md`

## Privacy & Security

- ✅ Tidak menyimpan data pribadi (nama, NIK, alamat)
- ✅ Hanya menyimpan anonymous Responden Code
- ✅ API keys disimpan di environment variables (tidak di kode)
- ✅ HTTPS untuk semua komunikasi
- ✅ Database encryption di Supabase
- ✅ JWT authentication untuk admin endpoints

## Kontribusi

1. Create feature branch: `git checkout -b feature/feature-name`
2. Commit changes: `git commit -am 'Add feature'`
3. Push ke branch: `git push origin feature/feature-name`
4. Open Pull Request

## License

[Sesuaikan dengan lisensi project]

## Support & Contact

Untuk pertanyaan atau feedback, hubungi:
- **Frontend Lead**: Andika Bella Pratama Putra
- **Backend Lead**: Nur Abdullah Kholiq
- **QA/Testing**: Syahrul Ramdhani

**Pembimbing**:
- apt. Nur Afni Syariah Nasar, M.Farm
- Nurihardiyanti, M.Farm

---

**Status**: MVP Development
**Last Updated**: January 2024
**Program Studi**: S1 Farmasi Klinis dan Komunitas
