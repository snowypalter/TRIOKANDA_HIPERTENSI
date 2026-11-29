# Kontrak integrasi backend — perlu dicocokkan dengan source backend aktual

ZIP tidak menyertakan implementasi backend. Dokumen `SUPABASE_INTEGRATION_GUIDE.md` menyebut Express, Supabase, dan beberapa service, tetapi source code-nya tidak ada di arsip. Maka daftar berikut adalah checklist kontrak yang perlu dicocokkan, bukan klaim bahwa endpoint telah tersedia.

## Route yang dirujuk langsung frontend

- `GET /health`
- `POST /api/chatbot/ask`
- `GET /api/chatbot/knowledge-base/stats`
- `GET /api/chatbot/knowledge-base/documents`
- `POST /api/chatbot/knowledge-base/reload`
- `GET /api/chatbot/tips/:category`

## Route yang disebut dokumentasi integrasi

- `/api/informed-consent`
- `/api/profiles`
- `/api/questionnaire`

Metode HTTP, payload, validasi, autentikasi, serta bentuk response untuk tiga kelompok route ini harus dibaca dari source backend aktual sebelum frontend diubah.

## Tabel yang ada di schema

- `informed_consent`
- `respondent_profiles`
- `questionnaire_responses`
- `questionnaire_summaries`
- `chat_logs`
- `document_sources`
- `research_sessions`
- `admin_users`
- `export_logs`

## Persyaratan backend

1. Validasi semua input server-side; jangan percaya validasi browser.
2. Simpan data per responden dengan transaksi atau mekanisme idempotensi yang mencegah duplikasi.
3. Jangan menerima atau menyimpan API key AI dari browser.
4. Gunakan service-role key hanya di server, melalui environment secret.
5. Proteksi endpoint admin dengan autentikasi dan role check.
6. Jangan izinkan anon membaca tabel penelitian.
7. Chatbot hanya boleh menyebut dokumen yang benar-benar diretrieval dan dipakai.
8. Jika knowledge base atau AI gagal, kembalikan error yang jelas; jangan jatuh ke jawaban hardcoded.
9. Batasi panjang input, rate limit endpoint chatbot, dan log error tanpa membocorkan data sensitif.
10. Terapkan retensi data dan prosedur penghapusan sesuai protokol penelitian.
