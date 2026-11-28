# TensiCare Frontend

Aplikasi web edukasi obat antihipertensi berbasis React dan TypeScript. Dirancang untuk memberikan informasi terstruktur, chatbot berbasis AI, dan kuesioner untuk pasien hipertensi di lingkungan Puskesmas.

## Deskripsi Project

**TensiCare** adalah platform edukasi kesehatan yang membantu pasien hipertensi memahami penggunaan obat antihipertensi dengan cara yang mudah dipahami, terutama untuk pengguna lansia. Platform ini menyediakan:

- **Materi Edukasi**: 4 modul pembelajaran terstruktur tentang hipertensi dan obat antihipertensi
- **Chatbot AI**: Sistem tanya-jawab berdasarkan materi edukasi (RAG - Retrieval-Augmented Generation)
- **Deteksi Gejala Darurat**: Pendeteksian otomatis gejala berbahaya dengan rujukan segera
- **Kuesioner**: SUS (System Usability Scale), Pretest, dan Posttest untuk pengukuran pemahaman
- **Dashboard Admin**: Untuk melihat log interaksi dan data kuesioner
- **Desain Aksesibel**: Antarmuka yang ramah untuk lansia dengan font besar dan kontras tinggi

## Teknologi yang Digunakan

- **Frontend Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **State Management**: React Hooks (Context API untuk session management)

## Struktur Folder

```
tensicare-frontend/
├── src/
│   ├── components/        # Reusable React components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── ChatBubble.tsx
│   ├── pages/             # Page components (full page views)
│   │   ├── HomePage.tsx
│   │   ├── ConsentPage.tsx
│   │   ├── ProfilePage.tsx
│   │   ├── MaterialsPage.tsx
│   │   ├── ChatbotPage.tsx
│   │   ├── SurveyPage.tsx
│   │   └── AdminPage.tsx
│   ├── utils/             # Utility functions and helpers
│   │   ├── api.ts         # API client configuration
│   │   ├── constants.ts
│   │   └── validators.ts
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts
│   ├── styles/            # Global styles
│   │   └── globals.css
│   ├── App.tsx            # Main app component with routing
│   └── main.tsx           # Vite entry point
├── public/                # Static assets
│   └── favicon.ico
├── .env.example           # Environment variables template
├── .gitignore             # Git ignore configuration
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
├── tailwind.config.js     # Tailwind CSS configuration
├── postcss.config.js      # PostCSS configuration
└── README.md              # This file
```

## Setup dan Instalasi

### Prasyarat

- Node.js >= 16
- npm atau yarn

### Instalasi Lokal (Development)

1. **Clone repository**
   ```bash
   git clone https://github.com/[username]/tensicare-frontend.git
   cd tensicare-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Konfigurasi environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Kemudian edit `.env.local` dan sesuaikan `VITE_API_URL` dengan URL backend Anda.

4. **Jalankan development server**
   ```bash
   npm run dev
   ```
   Aplikasi akan dapat diakses di `http://localhost:5173`

### Build untuk Production

```bash
npm run build
```

Output akan tersimpan di folder `dist/`

### Preview Build Production

```bash
npm run preview
```

## Alur Pengguna

1. **Halaman Beranda**: Pengguna membaca pengenalan TensiCare
2. **Informed Consent**: Pengguna membaca dan menyetujui persetujuan
3. **Form Profil**: Pengguna mengisi data demografis (usia, pendidikan, dll)
4. **Materi Edukasi**: Pengguna membaca 4 modul pembelajaran
5. **Chatbot**: Pengguna dapat bertanya tentang obat antihipertensi
6. **Kuesioner**: Pengguna mengisi SUS, Pretest, dan Posttest

## Integrasi dengan Backend

### API Base URL

Semua request API akan diarahkan ke `VITE_API_URL` yang dikonfigurasi di `.env.local`. Contoh:

- Development: `http://localhost:3000`
- Production: `https://api.tensicare.app`

### Struktur Response API

Semua endpoint backend diharapkan mengembalikan response JSON dengan format standar:

```json
{
  "success": true,
  "data": {},
  "message": "Success message"
}
```

Untuk error:

```json
{
  "success": false,
  "error": "Error message",
  "details": {}
}
```

### Session Management

- **Responden Code**: Disimpan di `sessionStorage` setelah pengguna setuju informed consent
- **Admin Token**: Disimpan di `localStorage` setelah admin login (dengan expiration)

## Chatbot RAG (Retrieval-Augmented Generation)

Chatbot menggunakan pendekatan RAG yang sederhana:

1. User mengirim pertanyaan ke endpoint `/api/chat`
2. Backend mengambil konteks dari materi edukasi tervalidasi
3. Backend mengirim pertanyaan + konteks ke Google Gemini API
4. Gemini memberikan jawaban berdasarkan konteks materi
5. Jawaban dikembalikan ke frontend dan ditampilkan

**Penting**: Chatbot hanya akan menjawab berdasarkan materi edukasi. Jika pertanyaan di luar scope, chatbot akan merekomendasikan untuk bertanya ke dokter/apoteker.

## Deteksi Gejala Darurat

Frontend melakukan deteksi keyword dasar sebelum mengirim ke backend. Jika terdeteksi gejala berbahaya:

- Pesan peringatan ditampilkan ke pengguna
- Backend akan mencatat sebagai emergency detection di log
- Nomor darurat akan ditampilkan

Gejala berbahaya yang terdeteksi: nyeri dada, sesak napas, lemah satu sisi, pusing berat, dll.

## Lint dan Format Code

```bash
# ESLint check
npm run lint

# Prettier format
npm run format

# Format dengan ESLint fix
npm run lint:fix
```

## Testing

Property-based testing tidak digunakan di versi pertama. Testing fokus pada:
- Unit tests untuk utilities dan components
- Integration tests untuk API flows
- Manual testing untuk E2E user journey

## Deployment ke Vercel

1. Push code ke GitHub repository
2. Login ke Vercel (https://vercel.com)
3. Import repository
4. Configure environment variables di Vercel dashboard
5. Deploy

Vercel akan otomatis melakukan build dan deployment.

## Troubleshooting

### "Cannot find module '@/components'"
Pastikan path aliases sudah dikonfigurasi di `vite.config.ts` dan `tsconfig.json`

### API requests timeout
Periksa apakah `VITE_API_URL` sudah benar dan backend sedang running

### Build error "Module not found"
Jalankan `npm install` untuk memastikan dependencies lengkap

## Contributing

1. Create feature branch (`git checkout -b feature/feature-name`)
2. Commit changes (`git commit -am 'Add feature'`)
3. Push to branch (`git push origin feature/feature-name`)
4. Open Pull Request

## License

[Sesuaikan dengan lisensi project]

## Kontak dan Support

Untuk pertanyaan atau feedback:
- Andika Bella Pratama Putra
- Nur Abdullah Kholiq
- Syahrul Ramdhani

Pembimbing:
- apt. Nur Afni Syariah Nasar, M.Farm
- Nurihardiyanti, M.Farm

---

**Program Studi**: S1 Farmasi Klinis dan Komunitas
