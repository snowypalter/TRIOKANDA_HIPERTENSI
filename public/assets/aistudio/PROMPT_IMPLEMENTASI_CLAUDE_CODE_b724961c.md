# PROMPT IMPLEMENTASI TENSICARE — UNTUK CLAUDE CODE / GOOGLE AI STUDIO

Kamu adalah senior full-stack engineer, UI/UX designer, accessibility specialist, dan application security engineer. Kerjakan proyek TensiCare yang ada di repository ini. Jangan membuat aplikasi baru dari nol dan jangan menghapus fungsi penelitian yang sudah ada.

## Tujuan
Lakukan redesign dan perbaikan implementasi menyeluruh dengan gaya **Friendly Medical**: hangat, profesional, mudah dibaca pasien dewasa/lansia, konsisten di desktop/tablet/mobile. Identitas produk tetap **TensiCare**.

## Baca sumber sebelum mengubah kode
Baca:
- `README.md`
- `UI_UX_DESIGN_SPECIFICATION.md`
- `FRONTEND_IMPLEMENTATION_SUMMARY.md`
- `SUPABASE_INTEGRATION_GUIDE.md`
- `.kiro/specs/tensicare-platform/requirements.md`
- `.kiro/specs/tensicare-platform/design.md`
- `supabase/schema.sql`
- seluruh file `tensicare-frontend/src/`
- `DEPLOYMENT_CHECKLIST.md`

Periksa `git status` dan jangan menimpa perubahan pengguna.

## Fakta penting dari audit
- Frontend React 18 + TypeScript + Vite + Tailwind.
- Enam tahap penelitian ada di `App.tsx`.
- `tensicare-backend/` tidak ada dalam ZIP yang diserahkan. Jangan mengklaim backend tersedia. Jika backend belum ada di workspace, buat laporan kebutuhan source/credential, jangan mengarang integrasi yang belum bisa diverifikasi.
- `AdminLanding.tsx` mempunyai data statis contoh `INITIAL_RESPONDENTS`, `INITIAL_BP_LOGS`, `INITIAL_CHAT_LOGS`. Hapus dari tampilan produksi. Admin harus menampilkan data dari API terautentikasi atau empty state yang jujur.
- `api.ts` mempunyai jawaban chatbot fallback hardcoded dan daftar knowledge-base palsu/statis. Jangan gunakan fallback tersebut untuk sesi penelitian. Jika backend tidak tersedia, tampilkan status layanan tidak tersedia dan jangan menyimpan jawaban buatan sebagai data penelitian.
- `checkHealth()` saat ini mengembalikan status OK dalam mode standalone/fallback. Ubah agar status backend mencerminkan hasil health check nyata.
- `supabase/schema.sql` tidak menunjukkan RLS/policies. Review migrasi hardening pada `patch/supabase/migrations/20261129_enable_rls_restrict_browser.sql`; jangan terapkan tanpa memeriksa semua pemanggil DB dan arsitektur backend.
- Skema `informed_consent` memiliki `ip_address` dan `user_agent`; tinjau minimisasi data dan kesesuaian consent.
- Spesifikasi desain lama menyebut fitur tracker tekanan darah/kuis tambahan yang bukan bagian dari alur 6 tahap pada `App.tsx`. Jangan menambahkan variabel, instrumen, pertanyaan, atau klaim klinis baru tanpa persetujuan.

## Jangan ubah hal berikut
1. Enam tahapan penelitian dan urutannya.
2. ID, teks, opsi, skala, dan jumlah pertanyaan pretest/posttest/SUS.
3. Rumus dan interpretasi SUS.
4. Nama field dan tipe data pada `src/types/index.ts`, kecuali ada migrasi terencana dan dijelaskan.
5. Data responden yang sudah benar-benar dikumpulkan.
6. Materi klinis atau klaim obat tanpa sumber yang tervalidasi.

## Arah desain
- Primary: `#2E5A44`
- Dark: `#234534`
- Pale sage: `#ECFDF5`
- Canvas: `#F7F7F4`
- Text: `#27272A`
- Muted: `#52525B`
- Accent: `#D97E4D` hanya untuk aksen.
- Font: Plus Jakarta Sans (heading), DM Sans (body).
- Radius card: 16–24px; tombol utama nyaman disentuh.
- Gunakan Lucide React untuk ikon, SVG custom untuk ilustrasi.
- Gunakan grid responsif, whitespace, hierarchy, empty/loading/error states.
- Pastikan semantik heading, label input, keyboard navigation, focus-visible, contrast, reduced motion, dan layar kecil.
- Jangan pakai emoji sebagai ikon navigasi utama.
- Hindari chart/dashboard dengan angka contoh. Jika belum ada data, tampilkan empty state.

## Halaman yang harus diaudit dan dirapikan
- Landing (`Landing.tsx`) — pertahankan seluruh materi dan callback; perbaiki visual tanpa membuang konten.
- Patient landing — samakan design system, hilangkan angka klaim yang tidak bersumber.
- Admin landing — hapus data dummy; sambungkan ke endpoint admin yang benar-benar tersedia dan terlindungi. Jika belum tersedia, tampilkan empty state + pesan belum terhubung.
- Step 1 informed consent.
- Step 2 respondent profile.
- Step 3 pretest.
- Step 4 education + chatbot.
- Step 5 posttest + SUS.
- Step 6 export/summary.
- ChatBot component.
- Mobile responsive states.

## Backend & database
1. Cari source backend di workspace. Jika ada, baca route, service, middleware, schema, tests, dan `.env.example` terlebih dahulu.
2. Cocokkan API contract frontend dengan backend nyata; jangan menebak method/payload.
3. Jangan pernah menaruh `SUPABASE_SERVICE_ROLE_KEY`, Gemini key, atau secret lain di `VITE_*` atau browser.
4. Terapkan server-side validation, rate limit, request size limits, error handling, admin auth/authorization, and audit logging.
5. RLS harus aktif untuk semua tabel exposed. Grants dan policies harus ditinjau bersama. Default browser roles tidak boleh membaca data penelitian.
6. Jangan membuat policy `USING (true)` atau anon write untuk tabel responden.
7. Pastikan admin data diekspor dari sumber database yang terotorisasi, bukan dari array hardcoded.
8. Untuk AI: sumber harus berasal dari knowledge base yang benar-benar ada; setiap citation harus cocok dengan dokumen retrieval. Bila retrieval kosong, katakan tidak menemukan sumber dan jangan mengarang daftar dokumen.
9. Jangan mengubah protokol consent atau retensi tanpa persetujuan pemilik penelitian.

## Tahapan pengerjaan wajib
A. Audit dan laporkan struktur, dependency, route, database, dan test yang ada.
B. Buat design tokens dan komponen reusable.
C. Terapkan visual per halaman sambil mempertahankan state/props/logic.
D. Benahi error/loading/empty state.
E. Audit dan perbaiki API integration.
F. Audit security dan database; siapkan migrasi terpisah, jangan jalankan otomatis di production.
G. Jalankan `npm install`, `npm run type-check`, `npm run lint`, `npm run build`, dan tes yang tersedia.
H. Uji manual alur enam tahap dari awal sampai ekspor.
I. Laporkan semua file yang berubah, test result, risiko tersisa, env vars yang dibutuhkan, dan instruksi deployment.

## Kriteria selesai
- Tidak ada data contoh yang ditampilkan sebagai data nyata.
- Tidak ada chatbot fallback hardcoded pada mode penelitian.
- Status backend hanya connected bila health endpoint nyata sukses.
- Seluruh enam tahap berjalan dan struktur instrumen tetap.
- Tidak ada secret di frontend.
- Admin endpoint terlindungi.
- Mobile responsive.
- Build/type-check/lint sukses, atau kegagalan dijelaskan dengan bukti.
- Jangan menulis "selesai" jika ada bagian yang belum bisa diverifikasi.

Mulai dengan audit repo dan tampilkan rencana file yang akan diubah. Lanjutkan implementasi setelah memastikan tidak ada perubahan pengguna yang akan tertimpa.
