# Requirements Document

## TensiCare Platform Overview

## Introduction

TensiCare adalah website edukasi berbasis web yang dirancang untuk meningkatkan pengetahuan pasien hipertensi tentang penggunaan obat antihipertensi di lingkungan Puskesmas. Platform ini menyediakan materi edukasi terstruktur, chatbot berbasis knowledge base, dan kuesioner untuk pengukuran pemahaman. Desain platform mengutamakan aksesibilitas untuk pengguna lansia dengan antarmuka yang sederhana, font besar, dan kontras warna tinggi.

## Glossary

- **TensiCare**: Platform website edukasi obat antihipertensi
- **Pengguna**: Pasien hipertensi yang mengakses platform, mayoritas lansia
- **Admin**: Pengelola platform di Puskesmas yang dapat mengakses data log dan kuesioner
- **Materi Edukasi**: Konten pembelajaran tentang hipertensi dan penggunaan obat, terbagi dalam 4 modul
- **Chatbot**: Sistem berbasis AI yang menjawab pertanyaan pengguna menggunakan pendekatan RAG (Retrieval-Augmented Generation)
- **RAG (Retrieval-Augmented Generation)**: Metode chatbot yang menjawab hanya berdasarkan materi edukasi tervalidasi
- **Kuesioner**: Instrumen pengukuran yang terdiri dari SUS, Pretest, dan Posttest
- **SUS (System Usability Scale)**: Skala pengukuran usability dengan 10 pertanyaan (skala 1-5)
- **Pretest**: Kuesioner pengetahuan sebelum penggunaan platform
- **Posttest**: Kuesioner pengetahuan setelah penggunaan platform
- **Informed Consent**: Persetujuan pengguna untuk partisipasi dan penggunaan data
- **Kode Responden**: Identitas anonim untuk melacak respons kuesioner tanpa data pribadi (format: RO-XXX)
- **Log Interaksi**: Catatan setiap pertanyaan chatbot, jawaban, waktu, dan sumber materi
- **Disclaimer**: Peringatan bahwa Chatbot bukan pengganti tenaga kesehatan
- **Gejala Berbahaya**: Kondisi kesehatan kritis (nyeri dada, sesak napas, lemah satu sisi tubuh, pusing berat) yang memerlukan rujukan segera
- **Profil Responden**: Data demografis dan klinis responden (usia, jenis kelamin, pendidikan, lama diagnosis, jenis obat, riwayat edukasi, kemampuan smartphone) untuk analisis kovariat ANCOVA

---

## Requirements

### Requirement 1: Platform dapat diakses via web browser di perangkat mobile dan desktop

**User Story:** Sebagai pasien hipertensi, saya ingin mengakses TensiCare dari smartphone atau komputer, sehingga saya dapat belajar kapan saja dan di mana saja.

#### Acceptance Criteria

1. WHEN pengguna membuka TensiCare di browser mobile, THE Platform SHALL menampilkan antarmuka yang responsif dan mudah dibaca
2. WHEN pengguna membuka TensiCare di browser desktop, THE Platform SHALL menampilkan antarmuka yang sesuai dengan ukuran layar desktop
3. THE Platform SHALL memiliki ukuran font minimal 16px untuk konten utama
4. THE Platform SHALL memiliki rasio kontras warna minimal 4.5:1 untuk aksesibilitas WCAG AA

---

### Requirement 2: Halaman Beranda menampilkan navigasi dan informasi singkat

**User Story:** Sebagai pengguna pertama kali, saya ingin melihat pengenalan tentang TensiCare dan menemukan navigasi ke materi, chatbot, dan kuesioner dengan mudah.

#### Acceptance Criteria

1. THE Homepage SHALL menampilkan logo Puskesmas dan branding TensiCare di bagian atas
2. THE Homepage SHALL menampilkan pengantar singkat tentang TensiCare (maksimal 3 kalimat)
3. THE Homepage SHALL menampilkan informasi singkat tentang hipertensi (maksimal 5 bullet points, bahasa sederhana)
4. THE Homepage SHALL menyediakan tombol/link navigasi yang jelas ke: Materi, Chatbot, dan Kuesioner
5. THE Homepage SHALL menggunakan warna dan ikon yang konsisten di seluruh platform

---

### Requirement 3: Konten materi edukasi tersimpan dalam file terpisah dan mudah diperbarui

**User Story:** Sebagai administrator, saya ingin materi edukasi disimpan dalam format file yang mudah diubah tanpa perlu modifikasi kode program.

#### Acceptance Criteria

1. THE Platform SHALL menyimpan konten materi edukasi dalam file terpisah (markdown atau JSON format)
2. WHEN administrator mengganti file materi, THE Platform SHALL menampilkan materi terbaru tanpa perlu restart aplikasi
3. THE Materi file SHALL mencakup placeholder teks yang jelas: "[ISI DARI PNPK HIPERTENSI KEMENKES 2026, DIVALIDASI APOTEKER]"
4. THE Platform SHALL TIDAK mengarang dosis atau nama obat; semua informasi farmakologi harus berdasarkan file materi yang tervalidasi

---

### Requirement 4: Halaman Materi menyajikan 4 modul edukasi terstruktur

**User Story:** Sebagai pasien, saya ingin mempelajari obat antihipertensi melalui modul yang terstruktur dan mudah dipahami.

#### Acceptance Criteria

1. THE Materi page SHALL menampilkan 4 modul: (1) Mengenal Hipertensi, (2) Aturan Pakai Obat, (3) Efek Samping, (4) Kepatuhan dan Gaya Hidup
2. WHEN pengguna membuka halaman Materi, THE Platform SHALL menampilkan daftar keempat modul dengan judul dan deskripsi singkat
3. WHEN pengguna mengklik modul, THE Platform SHALL menampilkan konten modul dalam format yang mudah dibaca (heading, bullet points, visual jelas)
4. EACH modul SHALL dapat diakses independen tanpa harus menyelesaikan modul sebelumnya
5. EACH modul SHALL dilengkapi tombol navigasi: "Modul Sebelumnya" dan "Modul Berikutnya"
6. WHEN pengguna menyelesaikan membaca modul, THE Platform SHALL menampilkan informasi progress (Modul 1/4, 2/4, dst)
7. THE Modul 2 "Aturan Pakai Obat" SHALL HANYA menjelaskan: (a) Golongan obat antihipertensi secara umum: ACEi (contoh: enalapril), ARB (contoh: losartan, telmisartan), CCB (contoh: amlodipine), Diuretik (contoh: hydrochlorothiazide); (b) Prinsip umum minum obat sesuai resep dokter; (c) JANGAN include tabel dosis spesifik atau resep mandiri
8. THE Modul 2 SHALL TIDAK menampilkan tabel dosis resep detail atau rekomendasi dosis mandiri
9. THE Modul 2 SHALL menyertakan disclaimer: "Dosis obat harus sesuai resep dokter. Jangan mengubah dosis tanpa konsultasi dengan dokter atau apoteker."

---

### Requirement 5: Chatbot menjawab pertanyaan berdasarkan materi tervalidasi (RAG)

**User Story:** Sebagai pasien yang ingin tahu lebih detail, saya ingin bertanya langsung kepada chatbot tentang penggunaan obat antihipertensi.

#### Acceptance Criteria

1. WHEN pengguna mengirim pertanyaan ke Chatbot, THE Chatbot SHALL mencari jawaban dari materi edukasi tervalidasi (RAG approach)
2. IF pertanyaan tersedia jawaban dalam materi, THE Chatbot SHALL menampilkan jawaban yang akurat dan melampirkan sumber materi yang digunakan
3. IF pertanyaan TIDAK tersedia jawaban dalam materi, THE Chatbot SHALL menampilkan respons: "Pertanyaan ini sebaiknya ditanyakan ke dokter/apoteker Puskesmas."
4. THE Chatbot SHALL TIDAK diizinkan mendiagnosis penyakit, mengubah dosis obat, atau menyarankan pasien untuk berhenti/mengganti obat
5. THE Chatbot interface SHALL menampilkan riwayat percakapan (chat history) yang mudah dibaca
6. THE Chatbot SHALL menampilkan disclaimer yang jelas: "Chatbot ini bukan pengganti tenaga kesehatan. Untuk konsultasi medis, hubungi dokter/apoteker Puskesmas."

---

### Requirement 6: Chatbot mendeteksi gejala berbahaya dan memberikan rujukan segera

**User Story:** Sebagai pengguna dengan gejala kritis, saya ingin chatbot mendeteksi kondisi darurat saya dan mengarahkan ke fasilitas kesehatan.

#### Acceptance Criteria

1. WHEN pengguna menyebutkan gejala berbahaya (nyeri dada, sesak napas, lemah satu sisi tubuh, pusing berat), THE Chatbot SHALL mendeteksi keyword gejala tersebut
2. IF gejala berbahaya terdeteksi, THE Chatbot SHALL menampilkan pesan peringatan: "Kondisi Anda memerlukan pertolongan segera! Silakan pergi ke fasilitas kesehatan terdekat atau hubungi ambulans."
3. THE Chatbot SHALL menampilkan nomor telepon darurat atau panduan rujukan (placeholder untuk data lokal Puskesmas)
4. THE Chatbot response time SHALL kurang dari 3 detik untuk memastikan respons cepat

---

### Requirement 7: Log interaksi chatbot tersimpan untuk evaluasi dan audit

**User Story:** Sebagai pengelola program, saya ingin melihat semua pertanyaan dan jawaban chatbot untuk mengevaluasi akurasi dan meningkatkan konten.

#### Acceptance Criteria

1. THE Platform SHALL mencatat setiap interaksi chatbot: waktu, pertanyaan pengguna, jawaban chatbot, sumber materi yang digunakan
2. THE Log data SHALL disimpan dengan format yang terstruktur dan mudah dianalisis
3. THE Log SHALL TIDAK berisi data pribadi pengguna (nama, NIK, alamat)
4. WHEN administrator mengakses halaman Admin, THE Platform SHALL menampilkan log interaksi dalam tabel yang dapat difilter berdasarkan tanggal

---

### Requirement 8: Halaman Kuesioner menampilkan SUS, Pretest, dan Posttest

**User Story:** Sebagai peneliti, saya ingin mengumpulkan data usability dan perubahan pengetahuan pasien melalui kuesioner yang terstruktur.

#### Acceptance Criteria

1. THE Kuesioner page SHALL menampilkan 3 jenis kuesioner: (1) System Usability Scale (SUS) - 10 pertanyaan, (2) Pretest Pengetahuan, (3) Posttest Pengetahuan
2. THE SUS SHALL menggunakan skala Likert 1-5 (Sangat Tidak Setuju - Sangat Setuju)
3. THE Pretest dan Posttest SHALL berisi soal dalam format multiple choice dengan 4 opsi jawaban
4. WHEN pengguna menyelesaikan SUS, THE Platform SHALL menghitung skor otomatis dengan formula SUS standar (0-100)
5. WHEN pengguna menyelesaikan Pretest/Posttest, THE Platform SHALL menampilkan skor otomatis dan persentase jawaban benar
6. THE Platform SHALL menampilkan perbandingan hasil Pretest vs Posttest jika kedua data tersedia

---

### Requirement 9: Soal kuesioner disimpan dalam file JSON terpisah

**User Story:** Sebagai kurator konten, saya ingin mengubah soal kuesioner tanpa perlu mengubah kode program.

#### Acceptance Criteria

1. THE Platform SHALL menyimpan soal SUS, Pretest, dan Posttest dalam file JSON terpisah
2. WHEN administrator mengganti file JSON soal, THE Platform SHALL memuat soal terbaru tanpa perlu restart aplikasi
3. THE JSON file SHALL memiliki struktur yang jelas dengan field: id, pertanyaan, opsi_jawaban, jawaban_benar (untuk Pretest/Posttest), bobot_skor (untuk SUS)

---

### Requirement 10: Pengguna dapat mengekspor hasil kuesioner ke CSV

**User Story:** Sebagai peneliti, saya ingin mengunduh semua data kuesioner dalam format CSV untuk analisis lebih lanjut di Excel atau tools statistik.

#### Acceptance Criteria

1. THE Kuesioner page SHALL menyediakan tombol "Ekspor ke CSV" untuk mengunduh hasil kuesioner
2. WHEN pengguna mengklik tombol ekspor, THE Platform SHALL menghasilkan file CSV dengan kolom: Kode Responden, Waktu Pengisian, Jenis Kuesioner, Skor, Jawaban Detail
3. THE CSV file SHALL dapat dibuka langsung di Microsoft Excel atau Google Sheets

---

### Requirement 11: Informed Consent ditampilkan sebelum pengguna menggunakan platform

**User Story:** Sebagai pengguna, saya ingin memahami bagaimana data saya akan digunakan sebelum saya mulai menggunakan platform.

#### Acceptance Criteria

1. WHEN pengguna pertama kali membuka platform, THE Platform SHALL menampilkan halaman Informed Consent
2. THE Informed Consent SHALL menjelaskan: (1) tujuan platform, (2) jenis data yang dikumpulkan, (3) jaminan privasi dan keamanan data
3. THE Informed Consent SHALL meminta Kode Responden anonim (contoh: RO-001) sebagai identitas non-pribadi
4. THE Platform SHALL TIDAK meminta data pribadi seperti nama, NIK, nomor telpon, atau alamat
5. WHEN pengguna setuju informed consent, THE Platform SHALL menyimpan status persetujuan dan memperbolehkan akses ke platform
6. IF pengguna tidak setuju, THE Platform SHALL menampilkan pesan bahwa platform tidak dapat diakses tanpa persetujuan

---

### Requirement 12: Form Profil Responden untuk Pencatatan Kovariat Penelitian

**User Story:** Sebagai peneliti, saya ingin mengumpulkan data demografis dan klinis responden untuk analisis kovariat penelitian menggunakan ANCOVA.

#### Acceptance Criteria

1. AFTER pengguna setuju informed consent, THE Platform SHALL menampilkan form "Profil Responden" sebelum pengguna melanjutkan ke Pretest
2. THE Form SHALL meminta data berikut (semua WAJIB diisi):
   - Usia (numeric input, range 18-120 tahun)
   - Jenis Kelamin (dropdown: Laki-laki, Perempuan)
   - Pendidikan Terakhir (dropdown: Tidak sekolah, SD, SMP, SMA, Diploma, S1, S2, S3)
   - Lama Diagnosis Hipertensi (dropdown: < 1 tahun, 1-3 tahun, 3-5 tahun, 5-10 tahun, > 10 tahun)
   - Jenis Obat Antihipertensi yang Diminum (checkboxes: ACEi, ARB, CCB, Diuretik, Lainnya)
   - Riwayat Edukasi Sebelumnya tentang Obat (dropdown: Tidak pernah, Pernah dari bidan/perawat, Pernah dari dokter, Pernah dari internet, Pernah dari media lain)
   - Kemampuan Menggunakan Smartphone (dropdown: Tidak bisa, Kurang lancar, Cukup lancar, Lancar, Sangat lancar)
3. WHEN pengguna submit form profil responden, THE Platform SHALL validate semua field adalah mandatory dan range value valid
4. THE Form data SHALL disimpan ke database dengan Kode Responden sebagai foreign key
5. WHEN administrator mengunduh CSV di halaman Admin, THE Platform SHALL include data profil responden (usia, jenis kelamin, pendidikan, lama diagnosis, jenis obat, riwayat edukasi, kemampuan smartphone) untuk siap dianalisis dengan ANCOVA
6. THE Form interface SHALL user-friendly dan mudah dipahami oleh lansia, menggunakan bahasa Indonesia sederhana

---

### Requirement 13: Halaman Admin dilindungi dengan password dan menampilkan data log

**User Story:** Sebagai administrator Puskesmas, saya ingin melihat log chatbot dan data kuesioner dengan aman.

#### Acceptance Criteria

1. THE Admin page SHALL memerlukan autentikasi password sebelum dapat diakses
2. WHEN administrator login, THE Admin page SHALL menampilkan dashboard dengan 2 bagian utama: (1) Log Chatbot, (2) Data Kuesioner
3. THE Log Chatbot section SHALL menampilkan tabel dengan kolom: Waktu, Pertanyaan, Jawaban, Sumber Materi
4. THE Log Chatbot section SHALL menyediakan filter berdasarkan tanggal dan search berdasarkan kata kunci pertanyaan
5. THE Data Kuesioner section SHALL menampilkan tombol "Unduh CSV" untuk mengunduh semua data SUS, Pretest, Posttest, dan Profil Responden
6. THE Admin page interface SHALL sederhana dan fungsional, tidak perlu design yang fancy

---

### Requirement 14: Privasi data dan keamanan API key

**User Story:** Sebagai organisasi kesehatan, saya ingin memastikan semua data pengguna dan API key tersimpan dengan aman sesuai regulasi.

#### Acceptance Criteria

1. THE Platform SHALL TIDAK menyimpan data pribadi pengguna (nama, NIK, nomor telpon, alamat)
2. THE Platform SHALL HANYA menyimpan Kode Responden anonim, persetujuan informed consent, Profil Responden, dan hasil kuesioner
3. THE Platform SHALL menyimpan API key (untuk chatbot/AI service) dalam environment variable, BUKAN di dalam kode program
4. THE Platform deployment SHALL menggunakan HTTPS untuk enkripsi data dalam transit
5. THE Platform backend database SHALL menggunakan enkripsi untuk data di rest (jika menggunakan database penyimpanan)
6. THE Platform architecture SHALL mematuhi standar regulasi kesehatan (misalnya GDPR atau regulasi privasi kesehatan lokal yang berlaku)

---

### Requirement 15: Dokumentasi komprehensif untuk pengembang dan pengelola

**User Story:** Sebagai developer atau pengelola sistem, saya ingin dokumentasi yang jelas tentang cara menjalankan, mengkonfigurasi, dan memelihara platform.

#### Acceptance Criteria

1. THE Platform SHALL menyertakan file README.md yang menjelaskan: (1) deskripsi project, (2) teknologi yang digunakan, (3) cara setup dan instalasi
2. THE README SHALL mendokumentasikan: (1) model/API yang dipakai untuk chatbot, (2) alur jawaban chatbot (RAG sederhana), (3) cara mengganti/update materi (file management), (4) cara konfigurasi environment variable
3. THE README SHALL berisi instruksi cara menjalankan aplikasi di development mode dan production mode
4. THE README SHALL menjelaskan struktur folder project dan fungsi setiap folder/file utama
5. THE Platform SHALL menyertakan file .env.example yang menunjukkan template environment variable yang diperlukan

---

### Requirement 16: Bahasa Indonesia sederhana dan menghindari jargon medis teknis

**User Story:** Sebagai pengguna lansia, saya ingin semua teks dalam bahasa Indonesia yang mudah dipahami tanpa istilah medis yang rumit.

#### Acceptance Criteria

1. EVERY konten teks di platform SHALL menggunakan bahasa Indonesia yang sederhana dan sesuai untuk target audience lansia
2. WHEN materi menjelaskan konsep medis, THE Materi SHALL menyertakan penjelasan sederhana atau analogi yang mudah dipahami
3. THE Platform SHALL menghindari jargon teknis medis kecuali jika diikuti dengan penjelasan sederhana
4. EXAMPLE: Jika menyebutkan "tekanan darah sistolik", THE Platform SHALL menambahkan penjelasan "(angka atas pada hasil pengukuran tekanan darah)"

---

### Requirement 17: User experience dioptimalkan untuk pengguna lansia

**User Story:** Sebagai pengguna lansia dengan keterbatasan teknologi, saya ingin menggunakan platform yang intuitif tanpa navigasi rumit.

#### Acceptance Criteria

1. THE Platform SHALL memiliki navigasi utama yang mudah dipahami dengan maksimal 3-4 menu utama (Beranda, Materi, Chatbot, Kuesioner, Admin)
2. THE Platform buttons dan links SHALL memiliki ukuran minimal 44x44 pixels untuk memudahkan penekanan pada perangkat touch
3. THE Platform SHALL memiliki ikon visual yang jelas dan konsisten untuk setiap menu dan tombol
4. THE Platform SHALL memberikan feedback visual yang jelas ketika pengguna melakukan aksi (contoh: tombol berubah warna saat diklik)
5. THE Platform dialogs dan error messages SHALL menampilkan teks yang jelas dan instruksi selanjutnya yang mudah diikuti
6. THE Platform SHALL TIDAK menampilkan lebih dari satu task utama per halaman untuk menghindari cognitive overload

---

### Requirement 18: Aplikasi adalah MVP (Minimum Viable Product) tanpa fitur tambahan

**User Story:** Sebagai project lead, saya ingin versi pertama platform fokus pada stabilitas dan core functionality.

#### Acceptance Criteria

1. THE Platform SHALL HANYA mengimplementasikan fitur yang tercantum dalam requirements document ini
2. THE Platform SHALL TIDAK menambahkan fitur tambahan seperti: gamifikasi, social features, atau advanced analytics di versi pertama
3. THE Platform SHALL fokus pada stabilitas, accuracy chatbot (RAG-based), dan user experience untuk lansia
4. WHEN semua core requirements telah tercapai, THE Development SHALL dihentikan sampai ada approval untuk fitur tambahan

---

## Tentang Platform

### Tim Peneliti

**Program Studi:** S1 Farmasi Klinis dan Komunitas

**Peneliti:**
- Andika Bella Pratama Putra
- Nur Abdullah Kholiq
- Syahrul Ramdhani

**Pembimbing:**
- apt. Nur Afni Syariah Nasar, M.Farm
- Nurihardiyanti, M.Farm

