# Referensi desain dan teknis

Referensi publik yang diperiksa pada 29 November 2026. Gunakan prinsipnya, jangan menyalin merek, logo, atau konten proprietary.

1. NHS Digital Service Manual — Accessibility design guidance  
   https://service-manual.nhs.uk/accessibility/design  
   Prinsip yang dipakai: WCAG 2.2, struktur heading semantik, kontras, keyboard focus, jangan mengandalkan widget/ikon yang tidak jelas.

2. NHS Digital Service Manual — Typography  
   https://service-manual.nhs.uk/design-system/styles/typography  
   Prinsip yang dipakai: heading semantik, konsistensi hierarki, teks rata kiri untuk keterbacaan.

3. Lucide React — official documentation  
   https://lucide.dev/guide/react/  
   https://lucide.dev/guide/react/getting-started  
   Prinsip yang dipakai: ikon sebagai komponen SVG individual, tree-shaking, ukuran/warna/stroke yang dapat diatur.

4. Supabase — Row Level Security  
   https://supabase.com/docs/guides/database/postgres/row-level-security  
   Prinsip yang dipakai: aktifkan RLS untuk tabel di schema terekspos, gabungkan grants dan policies, backend tetap harus melakukan otorisasi.

5. Supabase — Product security  
   https://supabase.com/docs/guides/security/product-security  
   Prinsip yang dipakai: periksa RLS, API exposure, auth, dan konfigurasi produksi.

6. WHO — Hypertension fact sheet  
   https://www.who.int/news-room/fact-sheets/detail/hypertension  
   Digunakan hanya sebagai referensi sumber edukasi kesehatan. Materi klinis TensiCare tetap harus diverifikasi dengan dokumen pedoman penelitian yang disetujui.

## Prinsip adaptasi ke TensiCare

- Sederhana dan mudah dipahami pasien dewasa/lansia.
- Jangan memakai angka tekanan darah contoh seolah-olah milik pengguna.
- Jangan memberi label klinis atau rekomendasi personal berdasarkan nilai contoh.
- Informasi medis harus mempunyai sumber yang dapat ditelusuri.
- Aksesibilitas adalah bagian desain inti, bukan dekorasi.
