# TensiCare — Audit Sumber dan Keputusan Redesign

Tanggal pemeriksaan: 29 November 2026  
Sumber: `triokanda_hipertensi.zip` yang diberikan dalam percakapan.

## 1. Struktur yang benar-benar ditemukan

- Frontend: React 18, TypeScript, Vite, Tailwind CSS.
- Komponen dan halaman penelitian: `Step1_InformedConsent.tsx` sampai `Step6_Admin.tsx`.
- Chatbot: `src/components/ChatBot.tsx`.
- Integrasi frontend: `src/utils/api.ts`.
- Database: `supabase/schema.sql`.
- Panduan desain: `UI_UX_DESIGN_SPECIFICATION.md`.
- Panduan Supabase: `SUPABASE_INTEGRATION_GUIDE.md`.

**Tidak ditemukan folder `tensicare-backend/` atau source server Express di ZIP.** Karena itu backend yang berjalan, route selain yang dirujuk frontend, validasi server, autentikasi admin, dan integrasi Gemini tidak dapat diverifikasi dari arsip.

## 2. Temuan berisiko

### A. Data contoh ditampilkan sebagai data
`src/pages/AdminLanding.tsx` berisi array statis `INITIAL_RESPONDENTS`, `INITIAL_BP_LOGS`, dan `INITIAL_CHAT_LOGS` dengan kode responden dan hasil contoh. Data ini tidak boleh ditampilkan sebagai data penelitian aktual.

### B. Chatbot memiliki fallback jawaban lokal
`src/utils/api.ts` memiliki `getLocalChatbotResponse()` dan daftar dokumen knowledge base yang ditulis langsung di kode. `askChatbot()` mengembalikan jawaban lokal jika API tidak dikonfigurasi atau gagal. Ini dapat membuat antarmuka tampak seolah-olah menggunakan chatbot/RAG walaupun backend tidak tersedia. Untuk pengambilan data penelitian, fallback ini harus dinonaktifkan; kegagalan layanan harus ditampilkan secara jujur.

### C. Health check menganggap mode standalone sebagai OK
`checkHealth()` mengembalikan status OK ketika `VITE_API_URL` kosong dan ketika permintaan gagal. Ini tidak boleh digunakan untuk menyatakan backend terhubung.

### D. Database belum menunjukkan kebijakan RLS
`supabase/schema.sql` membuat tabel penelitian, termasuk data profil, jawaban kuesioner, log chatbot, serta tabel admin. Dalam file schema yang diberikan tidak ditemukan `ENABLE ROW LEVEL SECURITY` maupun policy. Perlu hardening sebelum deployment. Migrasi pada paket ini menutup akses langsung browser; tinjau sebelum diterapkan.

### E. Privasi
Tabel `informed_consent` memiliki kolom `ip_address` dan `user_agent`. Tinjau kebutuhan, dasar persetujuan, masa retensi, dan minimisasi data. Jangan mengumpulkan informasi ini hanya karena tersedia di skema.

### F. Konten desain belum seluruhnya selaras dengan alur penelitian
Spesifikasi UI memuat tracker tekanan darah, kuis, dan fitur lain yang tidak seluruhnya sama dengan enam tahap aktual pada `App.tsx`. Jangan menambahkan instrumen atau variabel penelitian baru tanpa persetujuan peneliti/pembimbing dan persetujuan etik yang relevan.

## 3. Hal yang harus dipertahankan

- Alur 6 tahap dalam `App.tsx`.
- Bentuk data pada `src/types/index.ts`.
- Sumber dan ID pertanyaan di `src/utils/questionnaire.ts`.
- Perhitungan SUS pada `calculateSUSScore()` dan `interpretSUSScore()`.
- Struktur tabel yang sudah ada kecuali ada migrasi terencana.
- Pengumpulan chat log dan referensi sumber yang benar-benar dikembalikan backend.

## 4. UI/UX direction

- Brand: TensiCare.
- Gaya: Friendly Medical.
- Warna inti dari spesifikasi yang ada: `#2E5A44`, `#234534`, `#ECFDF5`, `#F7F7F4`, `#27272A`, `#52525B`.
- Font dari spesifikasi: Plus Jakarta Sans dan DM Sans.
- Mobile-first, target kontrol sentuh besar, label eksplisit, kontras memadai, keyboard focus terlihat, dan dukungan reduced motion.
- Ikon: `lucide-react`, SVG inline untuk ilustrasi khusus.
- Satu bahasa visual lintas landing, edukasi, chatbot, penelitian, dan admin.

## 5. Gerbang sebelum produksi

1. Source backend tersedia dan diperiksa.
2. Semua route frontend cocok dengan route backend yang nyata.
3. Backend melakukan validasi payload dan otorisasi.
4. Admin dashboard hanya menampilkan hasil query nyata; empty state saat tidak ada data.
5. Chatbot tidak mengarang sumber dan tidak menggunakan fallback hardcoded selama sesi penelitian.
6. Supabase RLS dan grants diverifikasi di proyek aktual.
7. Kebijakan consent, minimisasi data, retensi, dan akses admin disepakati.
8. `npm run type-check`, `npm run lint`, `npm run build`, serta tes alur penelitian berhasil.
