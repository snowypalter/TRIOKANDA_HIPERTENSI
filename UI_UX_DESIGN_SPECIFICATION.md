# 🎨 PANDUAN LENGKAP & SPESIFIKASI UI/UX TENSICARE
> **Dokumen Resmi Desain Antarmuka (UI/UX Design System & Wireframe Blueprint)**  
> **Platform Edukasi & Penggunaan Obat Hipertensi (TensiCare)**  
> **Tema Desain:** Light Mode — *Sage Green, Sand & Warm Alabaster*

---

## 1. 🌈 Design Tokens & Palet Warna

Sistem warna dirancang khusus untuk kenyamanan membaca pasien dewasa hingga lansia, memberikan nuansa tenang, higienis, dan terpercaya (*healthcare aesthetic*).

| Peran Warna | Nama Token | Nilai Hex | Tailwind Class | Penggunaan Utama |
| :--- | :--- | :--- | :--- | :--- |
| **Background Utama** | Warm Alabaster | `#F7F7F4` | `bg-[#F7F7F4]` | Seluruh kanvas & latar belakang website |
| **Card / Surface** | Pure White | `#FFFFFF` | `bg-white` | Kartu Bento, Modal, Panel form, Dropdown |
| **Border Halus** | Slate Border | `#E2E8F0` | `border-[#E2E8F0]` | Garis pembatas kartu, tabel, dan input |
| **Primary Brand** | Deep Sage Green | `#2E5A44` | `bg-[#2E5A44]` | Tombol utama, logo, judul hero, aksen aktif |
| **Primary Hover** | Forest Night | `#234534` | `hover:bg-[#234534]` | State hover tombol utama |
| **Secondary / Accent** | Pale Sage | `#ECFDF5` | `bg-[#ECFDF5]` | Badge kategori, latar ikon, highlight aktif |
| **Teks Utama** | Charcoal | `#27272A` | `text-[#27272A]` | Judul (H1–H4), label form, teks bacaan |
| **Teks Sekunder** | Slate Muted | `#52525B` | `text-[#52525B]` | Deskripsi modul, keterangan tanggal, subjudul |

### Indikator Klinis Tekanan Darah (Wajib Konsisten)
| Kategori Tensi | Standar Klinis (mmHg) | Warna Teks | Warna Latar | Contoh Badge |
| :--- | :--- | :--- | :--- | :--- |
| **Normal** | Sistolik &lt;120 **dan** Diastolik &lt;80 | `#16A34A` | `#DCFCE7` | `text-[#16A34A] bg-[#DCFCE7]` |
| **Pra-hipertensi / Waspada** | Sistolik 120–139 **atau** Diastolik 80–89 | `#D97706` | `#FEF3C7` | `text-[#D97706] bg-[#FEF3C7]` |
| **Hipertensi / Peringatan** | Sistolik ≥140 **atau** Diastolik ≥90 | `#E11D48` | `#FFE4E6` | `text-[#E11D48] bg-[#FFE4E6]` |

---

## 2. 🔤 Hierarki Tipografi (Typography Hierarchy)

Menggunakan kombinasi dua font modern dari Google Fonts:
- **Font Judul (Heading):** `Plus Jakarta Sans` (Tegas, modern, proporsional)
- **Font Tubuh (Body):** `DM Sans` (Sangat mudah dibaca oleh lansia pada layar digital)

```css
/* Import Google Fonts di index.html atau CSS */
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap');
```

| Tingkat | Font Family | Bobot (Weight) | Ukuran Desktop | Ukuran Mobile | Line Height |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display H1** | Plus Jakarta Sans | 800 (ExtraBold) | 56px – 64px | 36px – 40px | 1.15 |
| **Heading H2** | Plus Jakarta Sans | 700 (Bold) | 36px – 40px | 28px – 32px | 1.25 |
| **Section H3** | Plus Jakarta Sans | 700 (Bold) | 20px – 24px | 18px – 20px | 1.35 |
| **Card Title H4**| Plus Jakarta Sans | 600 (SemiBold) | 16px – 18px | 15px – 16px | 1.40 |
| **Body Large** | DM Sans | 400 / 500 | 16px | 15px | 1.60 |
| **Body Base** | DM Sans | 400 | 14px | 13.5px | 1.55 |
| **Caption / Meta**| DM Sans | 500 / 600 | 11px – 12px | 10.5px – 11px | 1.40 |

---

## 3. 📐 Tata Letak, Grid, & Elevasi (Layout & Grid)

### Breakpoints & Container
- **Max Width Container:** `1280px` (`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`)
- **Desktop (xl):** `1280px` ke atas (12 kolom)
- **Tablet (md/lg):** `768px – 1024px` (8 kolom)
- **Mobile (sm):** `375px – 640px` (4 kolom)

### Elevasi & Sudut Lengkung (Shadows & Radii)
- **Sudut Kartu / Card:** `rounded-2xl` (16px) untuk Bento card, `rounded-3xl` (24px) untuk modul besar
- **Sudut Tombol & Pill:** `rounded-full` (9999px)
- **Shadow Bertingkat:**
  - Default Card: `shadow-sm` (`box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05)`)
  - Hover Card: `hover:shadow-md hover:-translate-y-0.5 transition-all duration-200`
  - Floating Navbar: `shadow-sm backdrop-blur-md bg-white/90 border border-[#E2E8F0]`

---

## 4. 🧩 Struktur Komponen & Anatomi Visual (Component Wireframes)

### A. Floating Pill Navbar
```
+----------------------------------------------------------------------------------------------------+
|  [Logo] TensiCare     Beranda  |  Mengenal  |  Golongan Obat  |  Panduan  |  Pantau  |  AI  |  Kuis  |  [Portal Admin] [Mulai Belajar ->]  |
+----------------------------------------------------------------------------------------------------+
```
- **State Normal:** Background `rgba(255, 255, 255, 0.9)`, border `#E2E8F0`, padding horizontal `24px`.
- **Menu Hover:** Background `#ECFDF5`, teks `#2E5A44`.

---

### B. Hero Section Informatif
```
[Badge: * Platform Edukasi Hipertensi Berbasis AI]

Kenali Hipertensi,
Pahami Obatnya.

Kelola tekanan darah dengan panduan obat tervalidasi,
pemantauan mandiri berkala, dan asisten edukasi AI.

[ Tombol: Mulai Belajar -> ]   [ Tombol: Cek Tekanan Darah ]

----------------------------------------------------------------------
[ WIDGET KANAN / TENGAH ]
+-------------------------------------+  +--------------------------------+
|  TENSIMETER DIGITAL INTERAKTIF      |  |  MENGAPA SILENT KILLER?        |
|  120 / 80 mmHg (Nadi: 72 bpm)       |  |  > 70% pasien tanpa keluhan.   |
|  [V Tekanan Darah Normal]           |  |  Tekanan tinggi merusak ginjal |
+-------------------------------------+  |  & otak secara senyap.         |
                                         +--------------------------------+
```

---

### C. Modul 1: Mengenal Hipertensi (Tab View)
- **Tab 1: Klasifikasi Tensi** &rarr; Tabel interaktif Normal, Pra-hipertensi, Stadium 1 & 2 dengan warna badge.
- **Tab 2: Faktor Risiko** &rarr; 2 Kolom (Faktor genetik vs Gaya hidup) + Form Checklist Risiko Pasien.
- **Tab 3: Gejala & Komplikasi** &rarr; 5 Gejala waspada + 4 Komplikasi organ vital (Otak, Jantung, Ginjal, Mata).

---

### D. Modul 2: Ensiklopedia 6 Golongan Obat (Grid + Slide-over Modal)
Grid 6 Kartu:
1. `ACE Inhibitor` (*Kaptopril, Ramipril*)
2. `Angiotensin Receptor Blocker - ARB` (*Kandesartan, Valsartan*)
3. `Calcium Channel Blocker - CCB` (*Amlodipin, Nifedipin*)
4. `Diuretik Tiazid` (*HCT, Indapamid*)
5. `Beta Blocker` (*Bisoprolol, Atenolol*)
6. `Golongan Lain` (*Metildopa, Klonidin*)

**Anatomi Modal Detail Saat Kartu Diklik:**
- Header: Nama Resmi & Badge Golongan
- Contoh Obat Generik di Pasaran
- Cara Kerja Obat pada Pembuluh Darah
- Aturan Waktu Minum yang Tepat
- Efek Samping yang Perlu Diwaspadai
- Peringatan Khusus / Kontraindikasi

---

### E. Modul 3: Panduan 4 Pilar & Diet DASH
- **Kartu Kiri (4 Pilar Kepatuhan):**
  1. Sesuai Resep Dokter
  2. Jam Minum Konsisten
  3. Jangan Stop Obat Mendadak (*cegah rebound*)
  4. Aturan Jika Lupa Minum Dosis
- **Kartu Kanan (Diet DASH):**
  - Banner batas garam: Maksimal 1 sendok teh (2000 mg natrium) per hari.
  - Kartu hijau: Makanan dianjurkan (sayuran, pisang, nasi merah, ikan).
  - Kartu merah: Makanan dihindari (ikan asin, mi instan, jeroan, gorengan).
  - Aktivitas fisik aerobik 30 menit/hari.

---

### F. Modul 4: Tracker Tensi Mandiri
- **Form Kiri:** Tanggal, Sistolik, Diastolik, Nadi, Catatan Kondisi + Tombol Simpan.
- **Panel Kanan:** Grafik tren batang (Sistolik hijau tua `#2E5A44`, Diastolik hijau `#16A34A`) + Riwayat pengukuran dengan badge status otomatis.
- **Modal Panduan:** 4 Aturan pengukuran tensi yang benar (istirahat 5 menit, duduk tegak, tinggi manset sejajar jantung, jangan bicara).

---

### G. Modul 5: Chatbot AI TensiCare
- Ruang chat luas dengan avatar robot asisten.
- 5 Quick Question Chips untuk pertanyaan cepat.
- Input pertanyaan terhubung ke backend `POST /api/chatbot/ask` dengan fallback medis tervalidasi jika offline.
- Disclaimer medis wajib di bawah input.

---

### H. Modul 6: Kuis Evaluasi Pengetahuan
- Tahap 1: Input profil singkat (Kode responden, usia, gender, pendidikan).
- Tahap 2: Kuis 10 Soal pilihan ganda berprogres dinamis (`1/10` s.d. `10/10`) + box pembahasan jawaban.
- Tahap 3: Halaman hasil skor akhir (0–100) dan rekomendasi belajar.

---

### I. Portal Admin & Peneliti
- **4 KPI Cards:** Total Responden, Rata-rata Gain Skor, Persentase Tensi Terkontrol, Sesi Chatbot.
- **3 Tab Tabel Data:**
  1. Data Responden & Skor Kuis (Pre-test vs Post-test & 7 Kovariat ANCOVA).
  2. Riwayat Pemantauan Tekanan Darah Pasien.
  3. Log Chatbot AI & Dokumen Rujukan.
- **Tombol Ekspor CSV:** Unduh laporan `.csv` untuk analisis statistik lanjutan.

---

## 5. 🛠️ Panduan Implementasi di Figma atau Kode Frontend

Bagi perancang UI/UX yang ingin membuat variasi desain di Figma:
1. **Artboard Desktop:** Gunakan ukuran frame `1440 x 1024 px` atau `1280 x 800 px`.
2. **Artboard Mobile:** Gunakan ukuran frame `375 x 812 px` (iPhone 13/X) atau `390 x 844 px`.
3. **Auto-Layout:**
   - Section Spacing: `80px – 96px` (Desktop), `48px – 64px` (Mobile).
   - Card Padding: `24px – 32px`.
   - Item Gap: `12px – 16px`.
4. **Style Variables:** Buat color style sesuai tabel Token Warna di Bagian 1.
