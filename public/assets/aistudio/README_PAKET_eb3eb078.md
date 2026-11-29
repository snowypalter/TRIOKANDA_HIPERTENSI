# TensiCare Redesign Kit

Paket ini dibuat berdasarkan pemeriksaan arsip `triokanda_hipertensi.zip` yang diberikan.

## Isi paket

- `patch/tensicare-frontend/src/styles/tensicare-theme.css` — design tokens Friendly Medical, responsive utilities, focus states, reduced motion.
- `patch/tensicare-frontend/src/components/brand/TensiCareLogo.tsx` — logo berbasis Lucide.
- `patch/tensicare-frontend/src/components/brand/MedicalIllustrations.tsx` — tiga ilustrasi SVG original.
- `patch/tensicare-frontend/src/components/research/ResearchProgress.tsx` — progress 6 tahap penelitian.
- `patch/tensicare-frontend/src/components/ui/ServiceStatus.tsx` — status server yang eksplisit.
- `patch/supabase/migrations/20261129_enable_rls_restrict_browser.sql` — draft hardening RLS dan grants.
- `docs/` — audit, referensi, kontrak backend, dan prompt implementasi penuh.
- `scripts/apply-kit.ps1` — script Windows untuk menyalin komponen tambahan dan menambahkan dependency/import.

## Cara memasang

1. Ekstrak ZIP paket ini.
2. Ekstrak ZIP proyek TensiCare asli ke folder kerja lain.
3. Salin folder `patch` dan file `scripts/apply-kit.ps1` ke dalam root proyek TensiCare, atau jalankan script dari folder paket dengan lokasi root proyek sebagai current directory.
4. Buka PowerShell di root proyek TensiCare lalu jalankan:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\TensiCare_Redesign_Kit\scripts\apply-kit.ps1
   ```

   Sesuaikan path jika folder paket diberi nama berbeda.
5. Jalankan:

   ```powershell
   cd tensicare-frontend
   npm install
   npm run type-check
   npm run build
   ```

6. Baca `docs/PROMPT_IMPLEMENTASI_CLAUDE_CODE.md` lalu berikan prompt tersebut ke Claude Code/AI Studio bersama repo proyek.

## Batasan yang harus diketahui

Paket ini menyediakan fondasi visual dan implementasi tambahan yang dapat dipasang. Paket ini **belum merupakan backend lengkap** dan belum mengganti seluruh tampilan halaman lama. Source backend tidak terdapat di ZIP yang diaudit, sehingga endpoint, autentikasi, dan integrasi AI tidak boleh direkayasa berdasarkan asumsi.

Jangan jalankan migrasi SQL sebelum meninjau arsitektur backend aktual, grant, policies, dan kebutuhan akses. Migrasi tersebut sengaja tidak membuat policy publik.
