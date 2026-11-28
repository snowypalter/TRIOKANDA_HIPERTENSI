# Requirements Document

## Introduction

TensiCare adalah website edukasi interaktif yang dirancang khusus untuk pasien hipertensi di Puskesmas. Website ini menyediakan informasi tervalidasi tentang obat antihipertensi, termasuk aturan pakai, efek samping, dan kapan harus konsultasi dengan tenaga kesehatan (nakes). Melalui antarmuka yang user-friendly dan fitur chatbot berbasis knowledge base, TensiCare membantu pasien memahami dan mengelola pengobatan hipertensi mereka dengan lebih baik.

## Glossary

- **Pasien**: Individu yang mengalami hipertensi dan menggunakan website TensiCare
- **Nakes**: Tenaga kesehatan (dokter, perawat, atau bidan) di Puskesmas
- **Knowledge Base**: Database tervalidasi berisi informasi obat dan jawaban pertanyaan umum
- **Chatbot**: Sistem otomatis yang menjawab pertanyaan pasien berdasarkan Knowledge Base
- **Obat Antihipertensi**: Obat yang digunakan untuk menurunkan tekanan darah tinggi
- **TensiCare**: Sistem website edukasi obat antihipertensi
- **User Interface**: Antarmuka visual yang dilihat dan digunakan oleh Pasien
- **Konten Tervalidasi**: Informasi yang telah disetujui oleh tenaga kesehatan profesional
- **Fitur Responsif**: Kemampuan website untuk menyesuaikan tampilan di berbagai ukuran layar

## Requirements

### Requirement 1: Halaman Beranda

**User Story:** Sebagai Pasien baru, saya ingin melihat halaman utama yang menjelaskan TensiCare, sehingga saya memahami tujuan website dan dapat navigasi ke fitur yang saya butuhkan.

#### Acceptance Criteria

1. WHEN Pasien mengakses URL utama TensiCare, THE TensiCare SHALL menampilkan Halaman Beranda
2. THE Halaman Beranda SHALL menampilkan judul "TensiCare" dan deskripsi singkat tentang website
3. THE Halaman Beranda SHALL menampilkan menu navigasi yang berisi link ke halaman: Beranda, Materi Obat, dan Chatbot Tanya-Jawab
4. THE Halaman Beranda SHALL menampilkan informasi umum tentang hipertensi dalam bahasa yang mudah dipahami oleh pasien tanpa background medis
5. THE Halaman Beranda SHALL menampilkan identitas atau logo Puskesmas dan branding TensiCare

### Requirement 2: Halaman Materi Obat

**User Story:** Sebagai Pasien yang sedang mengonsumsi obat antihipertensi, saya ingin mengakses informasi lengkap tentang obat saya, sehingga saya dapat mengonsumsi obat dengan benar dan memahami efek samping yang mungkin terjadi.

#### Acceptance Criteria

1. WHEN Pasien mengakses Halaman Materi Obat, THE TensiCare SHALL menampilkan daftar Obat Antihipertensi yang tersedia
2. THE TensiCare SHALL menampilkan informasi untuk setiap Obat Antihipertensi yang mencakup: nama obat, dosis, jadwal minum, cara minum, efek samping, dan tanda bahaya
3. WHEN Pasien memilih satu Obat Antihipertensi, THE TensiCare SHALL menampilkan detail lengkap tentang Obat Antihipertensi tersebut
4. WHILE Pasien membaca informasi obat, THE TensiCare SHALL menyajikan informasi dalam format yang terstruktur dengan jelas (judul, sub-judul, poin-poin)
5. THE Halaman Materi Obat SHALL menampilkan bagian "Kapan Lapor ke Nakes" yang berisi daftar gejala atau kondisi yang memerlukan konsultasi segera dengan Nakes
6. WHERE Pasien ingin membandingkan dua obat, THE TensiCare SHALL menyediakan fitur perbandingan obat side-by-side

### Requirement 3: Fitur Chatbot Tanya-Jawab

**User Story:** Sebagai Pasien yang memiliki pertanyaan spesifik tentang obat saya, saya ingin dapat bertanya kepada chatbot, sehingga saya mendapatkan jawaban cepat berdasarkan informasi tervalidasi.

#### Acceptance Criteria

1. WHEN Pasien mengakses halaman Chatbot Tanya-Jawab, THE Chatbot SHALL menampilkan interface percakapan yang user-friendly dengan kolom input pertanyaan
2. WHEN Pasien memasukkan pertanyaan tentang Obat Antihipertensi, THE Chatbot SHALL mencari jawaban dalam Knowledge Base Konten Tervalidasi
3. IF pertanyaan Pasien sesuai dengan Knowledge Base, THEN THE Chatbot SHALL memberikan jawaban yang akurat dan relevan
4. IF pertanyaan Pasien tidak ditemukan dalam Knowledge Base, THEN THE Chatbot SHALL memberikan pesan bahwa pertanyaan tersebut tidak dapat dijawab dan menyarankan Pasien untuk konsultasi dengan Nakes
5. WHILE Pasien berinteraksi dengan Chatbot, THE Chatbot SHALL menjaga percakapan tetap terfokus pada topik Obat Antihipertensi dan edukasi kesehatan
6. THE Chatbot SHALL tidak memberikan diagnosis medis atau rekomendasi pengobatan yang menyimpang dari Konten Tervalidasi

### Requirement 4: Responsivitas dan Aksesibilitas

**User Story:** Sebagai Pasien yang mengakses TensiCare dari berbagai perangkat (smartphone, tablet, laptop), saya ingin interface yang dapat beradaptasi dengan layar saya, sehingga pengalaman saya konsisten dan mudah digunakan.

#### Acceptance Criteria

1. WHEN Pasien mengakses TensiCare dari perangkat dengan layar kecil (smartphone), THE TensiCare SHALL menyesuaikan layout dan font size agar tetap terbaca dan mudah dinavigasi
2. WHEN Pasien mengakses TensiCare dari perangkat dengan layar besar (desktop), THE TensiCare SHALL menampilkan layout yang optimal untuk layar besar
3. THE User Interface TensiCare SHALL menggunakan warna, font, dan kontras yang sesuai dengan standar aksesibilitas web
4. THE TensiCare SHALL memastikan semua tombol dan elemen interaktif dapat diakses dengan mudah baik menggunakan mouse maupun keyboard

### Requirement 5: Validasi dan Keamanan Konten

**User Story:** Sebagai administrator TensiCare, saya ingin memastikan bahwa semua konten yang ditampilkan telah divalidasi oleh Nakes, sehingga pasien hanya mendapatkan informasi akurat dan aman.

#### Acceptance Criteria

1. BEFORE Konten ditampilkan kepada Pasien, THE TensiCare SHALL memastikan Konten Tervalidasi telah disetujui oleh Nakes terauthorized
2. WHEN administrator menambahkan atau mengedit informasi Obat Antihipertensi, THE TensiCare SHALL memerlukan approval dari Nakes sebelum Konten tersebut dipublikasikan
3. THE Knowledge Base FOR Chatbot SHALL hanya berisi pertanyaan dan jawaban yang telah divalidasi oleh Nakes
4. THE TensiCare SHALL mencatat history perubahan Konten Tervalidasi untuk audit trail

### Requirement 6: Kemudahan Penggunaan untuk Pasien Tanpa Background Medis

**User Story:** Sebagai Pasien tanpa pengetahuan medis yang mendalam, saya ingin informasi dijelaskan dalam bahasa yang mudah saya pahami, sehingga saya dapat menggunakan TensiCare dengan percaya diri.

#### Acceptance Criteria

1. THE TensiCare SHALL menggunakan bahasa Indonesia yang sederhana dan mudah dipahami, menghindari istilah medis yang rumit atau memberikan penjelasan untuk istilah teknis yang perlu digunakan
2. THE User Interface SHALL menggunakan ikon visual dan infografis untuk menjelaskan konsep-konsep kesehatan yang kompleks
3. WHEN Pasien membaca informasi Obat Antihipertensi, THE TensiCare SHALL menyediakan contoh konkret atau skenario yang relatable
4. THE TensiCare SHALL menyediakan fitur pencarian yang memudahkan Pasien menemukan informasi yang mereka butuhkan tanpa perlu navigasi yang rumit

### Requirement 7: Dukungan Multi-bahasa (Opsional)

**User Story:** Sebagai Pasien yang lebih nyaman berbicara dalam bahasa daerah mereka, saya ingin TensiCare menyediakan opsi bahasa selain Bahasa Indonesia, sehingga akses informasi lebih mudah.

#### Acceptance Criteria

1. WHERE TensiCare mendukung multi-bahasa, THE TensiCare SHALL menyediakan pilihan bahasa di halaman utama
2. WHERE TensiCare mendukung multi-bahasa, THE TensiCare SHALL menerjemahkan semua konten edukasi ke dalam bahasa yang dipilih dengan akurasi tinggi
3. WHERE TensiCare mendukung multi-bahasa, WHEN Pasien memilih bahasa tertentu, THE Chatbot SHALL merespons dalam bahasa yang sama

### Requirement 8: Tracking dan Monitoring (Opsional)

**User Story:** Sebagai administrator atau Nakes di Puskesmas, saya ingin mengetahui bagaimana pasien menggunakan TensiCare, sehingga saya dapat meningkatkan konten dan memahami kebutuhan edukasi pasien.

#### Acceptance Criteria

1. WHERE TensiCare mengimplementasikan fitur monitoring, THE TensiCare SHALL mencatat statistik penggunaan seperti halaman yang paling sering dikunjungi dan pertanyaan chatbot yang paling sering diajukan
2. WHERE TensiCare mengimplementasikan fitur monitoring, THE TensiCare SHALL menyediakan dashboard untuk Nakes/administrator untuk melihat laporan penggunaan
3. WHERE TensiCare mengimplementasikan fitur monitoring, THE TensiCare SHALL mematuhi privasi Pasien dengan tidak menyimpan data personal yang teridentifikasi
