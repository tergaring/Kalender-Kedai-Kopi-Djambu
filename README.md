# Kedai Kopi Djambu — Ruang Pengurus

Prototipe web app internal **Asisten Konten Kedai Kopi Djambu** (Jl. Mas Suharto No. 16, Lempuyangan, Yogyakarta) berbasis HTML, CSS, dan JavaScript biasa dengan penyimpanan lokal (`localStorage`).

## Cara Menjalankan Lewat Server Lokal

Jalankan salah satu perintah berikut dari folder proyek ini agar navigasi relatif (`../shared/`) berjalan normal:

- **Menggunakan Python:**
  ```bash
  python -m http.server 8080
  ```
  Lalu buka `http://localhost:8080/` di browser.

- **Menggunakan XAMPP (Apache):**
  Pastikan layanan Apache aktif, lalu buka `http://localhost/Web%20kalender%20editorial/`.

- **Menggunakan Node.js (`serve`):**
  ```bash
  npx serve .
  ```

> **Catatan Koneksi & Font:** Tampilan menggunakan Google Fonts (**Lora** dan **DM Sans**), ikon **Material Symbols Outlined**, dan Tailwind CDN yang membutuhkan koneksi internet agar termuat dengan sempurna.

## Akun Demo Lokal

> **Penting:** Akun, PIN, dan sandi di bawah ini **hanya akun demo** untuk pengujian prototipe di perangkat lokal, bukan sistem autentikasi produksi.

| Akun | Peran | PIN (6 digit) | Sandi | Hak Akses Khusus |
| :--- | :--- | :--- | :--- | :--- |
| **Mas Dias** | Pemilik | `161226` | `djambu16` | Dapat mengonfirmasi detail & status **Menu Baru Desember** |
| **Barista** | Barista | `090016` | `kopi09` | Hanya dapat melihat status Menu Baru Desember (tidak bisa mengonfirmasi) |

## Pengujian Mode Offline

Aplikasi mendeteksi status jaringan melalui `navigator.onLine`. Untuk menguji tampilan dan perilaku offline secara manual di browser, tambahkan parameter URL `?offline=1` (contoh: `http://localhost:8080/beranda/code.html?offline=1`).

## Database MySQL (XAMPP & InfinityFree)

Aplikasi kini menyimpan dan menyinkronkan data ke database **MySQL** (dengan `localStorage` sebagai cache lokal saat offline):
- Skema relasional: [`database/schema.sql`](database/schema.sql) (`accounts`, `campaigns`, `menu_items`, `drafts`, `schedules`, `evaluations`, `reposts`).
- Koneksi & API PHP (PDO): [`api/db.php`](api/db.php), [`api/auth.php`](api/auth.php), [`api/state.php`](api/state.php).
- **XAMPP Lokal:** Pastikan layanan **MySQL** dan **Apache** aktif. Pada permintaan pertama, `api/db.php` otomatis membuat database `djambu_editorial`, membuat tabel, dan mengisi data contoh Desember 2026.
- **InfinityFree / Hosting:** Buat database MySQL dari control panel InfinityFree, lalu isi `DB_HOST`, `DB_NAME`, `DB_USER`, dan `DB_PASS` di `api/config.local.php` (atau impor `database/schema.sql` lewat phpMyAdmin bila perlu).

## Integrasi API Asisten

Panel **Asisten (S-AI)** terhubung ke model `gemini-3.5-flash-lite` (dengan fallback `gemini-flash-latest`) melalui alur berikut:
1. Saat dijalankan melalui **XAMPP (Apache + PHP)**, permintaan dikirim ke proxy lokal [`api/assistant.php`](api/assistant.php) yang membaca kunci dari environment variable `GEMINI_API_KEY` atau file lokal `api/config.local.php` (diabaikan oleh `.gitignore`).
2. Jika baru melakukan *clone* dari GitHub, salin [`api/config.example.php`](api/config.example.php) menjadi `api/config.local.php` lalu isi dengan API key Gemini Anda.
3. Jika proxy PHP tidak tersedia, Asisten otomatis beralih ke template lokal agar editor tetap bisa dipakai.
4. Seluruh aturan privasi (*tanpa wajah/keramaian pelanggan*) dan pengingat konfirmasi **Menu Baru Desember** tetap ditegakkan baik di instruksi sistem API maupun di validasi klien.

> **Catatan Keamanan:** Kunci API tidak disimpan di repositori GitHub. Untuk penggunaan produksi, simpan kunci di environment variable `GEMINI_API_KEY`.

## Pengaturan Jam Ramai

Konstanta `PEAK_HOURS` berada di satu tempat di [`shared/app.js`](shared/app.js) (bawaan: `11.00–14.00` dan `17.00–20.30 WIB`) dan diberi komentar agar nilainya dikonfirmasi ulang oleh pemilik kedai.
