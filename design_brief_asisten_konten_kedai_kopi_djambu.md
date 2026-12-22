# Design Brief — Asisten Konten Kedai Kopi Djambu

**Produk:** Asisten Konten Kedai Kopi Djambu (Prototipe AI E-Service, Domain E-Commerce)  
**Lokus:** Kedai Kopi Djambu, Jl. Mas Suharto No. 16, Kel. Tegal Panggung, Kec. Danurejan, Kota Yogyakarta (kawasan Lempuyangan)  
**Pengguna:** Pengurus kedai (Mas Dias sebagai pemilik & barista; satu peran tunggal, tanpa area publik)  
**Platform:** Web app responsif (*mobile-first*: mobile, tablet, desktop)  
**Bahasa UI:** Bahasa Indonesia (nada santai tapi sopan, langsung ke inti)

---

## 1. Design Principles (3 Aturan Wajib)

1. **Selesai dalam 30 Detik di Sela Jam Ramai**  
   Mas Dias dan barista membuka aplikasi ini sambil berdiri di belakang bar, di antara pesanan masuk. Setiap layar hanya boleh memiliki **satu aksi utama (*primary action*)** yang jelas, teks singkat tanpa paragraf panjang, dan tidak boleh ada layar "pengaturan rumit" yang menghalangi tugas utama (menjadwal, mengedit draf, atau mengecek kampanye).
2. **Privasi Pelanggan Terlihat, Bukan Tersembunyi**  
   Batasan privasi tidak boleh hanya ada di syarat & ketentuan. UI harus menampilkan **pengingat privasi kontekstual** tepat di titik pembuatan dan penyuntingan konten (kartu draf, editor, dan panel Asisten), serta secara visual mengunci jawaban Asisten agar hanya menyarankan sudut pandang suasana kedai, fasilitas, produk, dan barista—bukan wajah atau keramaian pelanggan.
3. **Asisten sebagai Alat Bantu, Manusia yang Memegang Kendali**  
   Semua hasil dari Asisten (ide, *hook*, *script*, *caption*, saran jam tayang) selalu hadir dalam bentuk draf yang dapat langsung disunting manual, dilengkapi penanda sumber fakta (misalnya status konfirmasi menu baru Desember oleh pemilik). Asisten tampil sebagai panel pendamping (*bottom sheet* / *side panel*), tidak pernah mengambil alih layar utama.

---

## 2. Visual Direction

### Mood & Referensi
- **Mood:** Hangat, tenang, rapi, dan membumi—seperti meja kayu jati di kedai kopi pagi hari dengan buku catatan kertas krem dan pulpen tinta coklat.
- **Referensi Estetika:** Jurnal catatan harian kedai kopi independen, kartu menu cetak berbahan kertas katun (*uncoated paper*), dan alat kerja editorial yang tenang (seperti iA Writer atau buku agenda kertas) alih-alih dasbor SaaS.
- **Bahasa Visual Asisten:** Disebut **"Asisten"** saja. Tanpa ikon robot, tanpa ikon *sparkle* (✨), tanpa label *"AI-Powered"*. Ditandai secara halus dengan ikon pensil/catatan atau garis aksen terakota tipis, dengan nada bicara hangat dan ringkas.

### Apa yang Harus Dihindari (Larangan Keras)
- **Warna:** Gradien mencolok, warna neon, ungu, atau biru elektrik khas produk AI/startup teknologi.
- **Efek:** *Glassmorphism*, bayangan tebal (*heavy drop shadows*), ilustrasi 3D, atau animasi berlebih yang memperlambat perangkat di bar.
- **Tata Letak:** Dasbor padat berisi banyak widget sekaligus, kotak-kotak berwarna saling bertumpuk, dan lebih dari satu kartu informasi per baris di tampilan mobile.
- **Konten & Dekorasi:** Emoji berlebihan di label UI maupun di saran *caption* bawaan.

---

## 3. Design Tokens

### A. Palet Warna (Kontras Terverifikasi WCAG AA)
Keputusan palet berbasis kertas krem dan kopi sangrai agar nyaman dibaca di bawah cahaya lampu kedai yang hangat maupun di luar ruangan saat siang hari:

| Token | Hex | Peran & Alasan |
| :--- | :--- | :--- |
| `--color-bg-canvas` | `#FAF7F2` | **Krem Kertas Hangat.** Latar utama halaman; mengurangi silau putih murni pada layar HP. |
| `--color-bg-surface` | `#FFFFFF` | **Putih Bersih.** Permukaan kartu konten, input form, dan panel Asisten agar hierarki tetap ringan. |
| `--color-bg-subtle` | `#F3EDE3` | **Krem Kayu Muda.** Latar sekunder untuk *chip* netral, header kalender, dan kotak pengingat privasi. |
| `--color-border-hairline` | `#E5DDD2` | **Garis Kertas.** Pembatas antar bagian (1px) untuk mengelompokkan konten tanpa kotak berat. |
| `--color-text-primary` | `#2C221E` | **Espresso Tua.** Teks utama & judul (rasio kontras ~13.9:1 di `#FAF7F2`, ~15.0:1 di `#FFFFFF`). |
| `--color-text-secondary` | `#5C4D45` | **Kopi Sedang.** Subjudul, metadata jadwal, dan label (rasio kontras ~7.5:1 di `#FAF7F2`). |
| `--color-text-muted` | `#7A6A61` | **Tanah Redup.** Placeholder & catatan kaki (rasio kontras ~4.8:1 di `#FAF7F2`, lolos AA). |
| `--color-primary` | `#4A3228` | **Coklat Panggang.** Tombol aksi utama & elemen aktif (teks `#FFFFFF` kontras ~11.8:1). |
| `--color-primary-hover` | `#38251D` | **Espresso Pekat.** Kondisi *hover* / *pressed* tombol utama. |
| `--color-accent-terracotta` | `#B85D3B` | **Terakota Lembut.** Aksen hangat tunggal untuk status *Draf*, tenggat kampanye, dan lencana pengingat privasi (teks `#FFFFFF` kontras ~4.6:1). |
| `--color-accent-terracotta-soft` | `#F9ECE7` | Latar lembut untuk banner pengingat privasi & peringatan konfirmasi pemilik. |
| `--color-status-olive` | `#4E6B50` | **Hijau Zaitun Redup.** Status *Siap*, *Terunggah*, dan data terkonfirmasi (teks `#FFFFFF` kontras ~5.8:1). |
| `--color-status-olive-soft` | `#ECF1EC` | Latar lembut untuk lencana status siap/terunggah. |
| `--color-error` | `#A63A2B` | **Merah Bata.** Pesan galat validasi & status gagal simpan (teks `#FFFFFF` kontras ~6.4:1). |

### B. Tipografi (Maksimal 2 Font)
- **Heading (`--font-heading`):** **Lora** (Serif humanis)  
  *Alasan pemilihan:* Dibandingkan *Fraunces* yang memiliki *ink trap* ekspresif dan cenderung mencolok pada ukuran kecil, **Lora** memiliki proporsi kalem, lengkungan huruf yang hangat seperti tipografi buku/menu cetak, dan tetap tajam terbaca di layar HP selebar 390px.
- **Body & UI (`--font-body`):** **DM Sans** (Sans-serif geometris-humanis)  
  *Alasan pemilihan:* **DM Sans** sangat bersih untuk bahasa Indonesia yang banyak menggunakan kata berulang dan imbuhan panjang, memiliki keterbacaan tinggi pada ukuran 12px–14px (label kalender & status), serta mendukung `tabular-nums` agar tanggal jadwal dan nominal rupiah (`Rp75.000`, `Rp500.000`) sejajar rapi.

**Skala Tipografi:**
- `display`: 28px / line-height 1.25 / weight 600 (Lora) — Judul sapaan Beranda
- `h1`: 22px / line-height 1.3 / weight 600 (Lora) — Judul halaman
- `h2`: 18px / line-height 1.35 / weight 600 (Lora) — Judul bagian & nama kampanye
- `h3`: 16px / line-height 1.4 / weight 600 (DM Sans) — Judul kartu konten
- `body`: 15px / line-height 1.55 / weight 400 (DM Sans) — Teks utama, *caption*, percakapan Asisten
- `body-sm`: 13px / line-height 1.45 / weight 400 (DM Sans) — Metadata waktu produksi, catatan privasi
- `caption`: 12px / line-height 1.35 / weight 500 (DM Sans) — Label status, peran kanal (IG/TikTok)

### C. Skala Spacing, Radius & Shadow
- **Spacing (basis 4px):** `4px` (`xs`), `8px` (`sm`), `12px` (`md`), `16px` (`lg`), `24px` (`xl`), `32px` (`2xl`), `48px` (`3xl` antar bagian utama).
- **Border Radius:** `4px` (lencana/chip status), `8px` (tombol & input), `12px` (kartu konten & sheet), `999px` (pil filter & indikator kanal).
- **Shadow (minimalis, hampir datar):**  
  - `--shadow-none`: `none` (standar kartu; mengandalkan garis `1px solid #E5DDD2`).  
  - `--shadow-sheet`: `0 -4px 20px rgba(44, 34, 30, 0.08)` (hanya untuk *bottom sheet* Asisten dan modal konfirmasi agar terasa terangkat lembut seperti kertas di atas meja).

---

## 4. Screen Inventory (Khusus Area Pengurus)

Seluruh layar hanya dapat diakses oleh pengurus kedai (Mas Dias & barista). Tidak ada area publik.

| ID | Nama Layar | Tujuan Utama |
| :--- | :--- | :--- |
| **S0** | **Masuk Pengurus (Login)** | Autentikasi sederhana dan cepat untuk Mas Dias dan barista menggunakan PIN kedai atau email/sandi yang tersimpan di perangkat kedai, menjaga agar catatan internal dan jadwal tidak terbuka ke publik. |
| **S1** | **Beranda** | Ringkasan operasional harian: status jadwal Instagram & TikTok minggu ini, progres kampanye aktif (Ulang Tahun ke-2 & Mini Bricks), pengingat menu baru Desember yang belum dikonfirmasi, dan akses satu ketuk ke jadwal atau Asisten. |
| **S2** | **Ide & Draf Konten** | Tempat menyimpan, menyaring, dan menyunting draf konten (ide, *hook*, *script* video pendek, *caption*) lengkap dengan daftar periksa privasi pelanggan dan tombol edit manual penuh. |
| **S2-A** | **Editor Draf Konten** | Layar/tampilan fokus untuk mengedit detail satu konten (judul, format, kanal IG/TikTok, *hook*, *script*, *caption*, izin publikasi orang) serta memanggil panel Asisten untuk revisi spesifik. |
| **S3** | **Jadwal & Kampanye** | Fitur inti: kalender konten mingguan/bulanan dengan status (*Ide, Draf, Siap, Terunggah*), pembagian peran Instagram vs TikTok (aturan IG lebih dulu baru TikTok), catatan waktu produksi agar tidak bentrok jam ramai, dan pelacak kampanye aktif. |
| **S4** | **Interaksi & Evaluasi** | Ringkasan masukan DM, komentar, ulasan pelanggan, serta daftar *repost* KOL/kolaborator/pelanggan yang mengunggah sendiri sebagai bahan evaluasi konten berikutnya (tanpa menyimpan data pribadi sensitif). |
| **S-AI** | **Panel Asisten (Overlay)** | Bukan halaman penuh: tampil sebagai *bottom sheet* (mobile) atau *side panel* (tablet/desktop) di atas S1, S2, atau S3 untuk meminta ide, *hook*, *script*, *caption*, atau saran waktu produksi. |

---

## 5. User Flow (Journey Utama)

### Journey 1: Pengurus Menjadwalkan Konten (IG dulu, lalu TikTok)
1. Pengurus membuka **Beranda (S1)** dan mengetuk tombol utama **"Tambah Jadwal"** atau berpindah ke tab **Jadwal & Kampanye (S3)**.
2. Di kalender mingguan **S3**, pengurus mengetuk slot tanggal kosong (misalnya Kamis, 10 Desember) atau memilih konten berstatus *Siap* dari daftar draf.
3. Pengurus memilih kanal utama **Instagram** terlebih dahulu (aturan sistem: sistem memberi catatan halus jika konten dijadwalkan ke TikTok sebelum versi Instagram memiliki tanggal).
4. Pengurus mengisi **catatan waktu produksi** (misalnya: *"Rekam jam 09.00–10.00 sebelum jam ramai siang"*), memilih status (*Ide / Draf / Siap / Terunggah*), lalu menekan **"Simpan ke Jadwal"**.
5. Konten muncul di kalender mingguan dengan penanda kanal dan status; jika dijadwalkan juga untuk TikTok, sistem otomatis menawarkan tanggal setelah jadwal Instagram.

### Journey 2: Pengurus Membuat Draf dengan Asisten (Dengan Batasan Privasi)
1. Di **Ide & Draf Konten (S2)** atau saat membuka **Editor Draf (S2-A)**, pengurus mengetuk tombol **"Buka Asisten"** (bukan aksi utama, melainkan tombol pendamping).
2. **Panel Asisten (S-AI)** terbuka sebagai *bottom sheet* (mobile) / *side panel* (desktop) dengan *prompt* cepat kontekstual (contoh: *"Ide video ulang tahun ke-2 tanpa wajah pelanggan"*, *"Script 30 detik menu baru Desember"*).
3. Jika pengurus meminta ide tentang menu baru Desember yang belum dikonfirmasi detailnya oleh Mas Dias, Asisten menampilkan **pengingat konfirmasi pemilik** dan tidak mengarang harga/rasa.
4. Asisten menghasilkan *hook*, *script* pendek, dan *caption* yang berfokus pada suasana kayu kedai, seduhan kopi, atau barista—secara otomatis menghindari saran merekam wajah/keramaian tamu.
5. Pengurus menekan **"Salin ke Draf"**. Konten masuk ke **Editor Draf (S2-A)** dalam mode dapat diedit sepenuhnya; pengurus membaca **Pengingat Privasi & Izin Publikasi** di bagian atas/bawah editor, menyunting teks sesuai gaya kedai, lalu menekan **"Simpan Draf"**.

### Journey 3: Pengurus Memantau Kampanye Ulang Tahun ke-2 & Mini Bricks
1. Pengurus membuka **Beranda (S1)** dan melihat kartu ringkasan **Kampanye Aktif: Ulang Tahun ke-2 & Mini Bricks Competition** (20 Nov – 20 Des 2026).
2. Pengurus mengetuk kartu tersebut untuk masuk ke bagian **Pelacak Kampanye** di **Jadwal & Kampanye (S3)**.
3. Pengurus melihat dua status terpisah:
   - *Mini Bricks Competition* (belanja Rp75.000 gratis mini bricks; hadiah tercepat Rp500.000; pengumuman 20 Des) beserta daftar konten pendukung yang sudah *Terunggah* vs masih *Draf*.
   - *Rencana Video Ulang Tahun ke-2* (mengingat saat ini baru ada poster & *standing banner*, belum ada video) dengan daftar tugas produksi video yang bisa langsung dijadwalkan ke tanggal sebelum 20 Desember.
   - *3–4 Menu Baru Awal Desember* dengan status **"Perlu Konfirmasi Pemilik"** agar Mas Dias bisa melengkapi nama/harga sebelum dibuatkan materi promo.

---

## 6. Layout per Screen

Aturan tata letak umum: *clean*, ruang kosong lega (`24px–32px` antar bagian), maksimal **1 kartu informasi per baris di mobile**, pengelompokan memakai garis tipis (`1px solid #E5DDD2`) dan jarak vertikal, bukan kotak berwarna bertumpuk.

### S0: Masuk Pengurus (Login)
- **Hierarki:** Logo/Nama *"Kedai Kopi Djambu — Ruang Pengurus"* (Lora H1) → Subjudul singkat *"Jl. Mas Suharto No. 16, Yogyakarta"* → Form ringkas (Pilih akun: *Mas Dias* / *Barista* + Input PIN 6 digit atau Sandi) → Tombol utama **"Masuk"**.
- **Primary Action:** Tombol **"Masuk"** (lebar penuh di mobile).
- **Komponen:** `TextInput`, `PinInput` / `PasswordInput`, `PrimaryButton`, `InlineNotice` (catatan keamanan bahwa area ini khusus internal kedai).

### S1: Beranda
- **Hierarki:**
  1. **Header Sapaan:** *"Halo, Mas Dias"* + tanggal hari ini + tombol sekunder kecil **"Buka Asisten"** di kanan atas.
  2. **Aksi Utama Tunggal:** Tombol **"Jadwalkan Konten"** (atau **"Buat Draf Baru"** jika minggu ini kosong).
  3. **Status Minggu Ini (IG vs TikTok):** Satu kartu ringkas berisi 2 baris perbandingan: progres konten *Instagram* (Info kedai, kegiatan, promo) dan *TikTok* (Edukasi/resep, live, variasi video).
  4. **Kampanye Aktif & Perhatian Khusus:** Maksimal 1 kartu per baris—kartu *Ulang Tahun ke-2 & Mini Bricks* (menampilkan sisa hari menuju 20 Des & pengingat belum ada video) serta baris pengingat *3–4 Menu Baru Desember (Perlu Konfirmasi)*.
  5. **Konten Terdekat:** Daftar ringkas 2–3 jadwal terdekat minggu ini dengan status (*Ide/Draf/Siap/Terunggah*).
- **Primary Action:** **"Jadwalkan Konten"**.
- **Komponen:** `TopBar`, `PrimaryButton`, `ChannelStatusSummary`, `CampaignTrackerCard`, `ScheduleListItem`, `AssistantTrigger`.

### S2: Ide & Draf Konten
- **Hierarki:**
  1. **Header & Filter:** Judul *"Ide & Draf Konten"* + tab/pil filter status (*Semua, Ide, Draf, Siap*) dan kanal (*IG / TikTok*).
  2. **Banner Pengingat Privasi (Selalu Terlihat):** Garis tipis terakota di atas daftar: *"Ingat: hindari wajah & keramaian pelanggan. Fokus ke suasana, fasilitas, produk, atau barista."*
  3. **Daftar Kartu Draf (1 kartu per baris di mobile):** Menampilkan judul draf, lencana status, peran kanal, cuplikan *hook*, dan indikator *"Perlu cek izin"* jika draf melibatkan orang/barista.
- **Primary Action:** **"Buat Draf Baru"**.
- **Komponen:** `FilterPillBar`, `PrivacyBanner`, `DraftCard`, `StatusBadge`, `ChannelTag`, `PrimaryButton`.

### S2-A: Editor Draf Konten
- **Hierarki:**
  1. **Bar Atas:** Tombol kembali + lencana status (dapat diubah: *Ide → Draf → Siap → Terunggah*) + tombol **"Buka Asisten"**.
  2. **Kotak Pengingat Privasi & Izin:** Checklist wajib dicentang jika konten merekam orang (*"Foto/video ini tidak menampilkan wajah pelanggan tanpa izin publikasi"*).
  3. **Field Konten (Semua Dapat Diedit Manual):** Judul Konten, Kanal & Peran (IG: Info/Kegiatan/Promo vs TikTok: Edukasi/Live/Variasi), *Hook* (pembuka 3 detik), *Script* Singkat, *Caption*, dan Catatan Waktu Produksi.
  4. **Aksi Bawah (Sticky):** Tombol **"Simpan Draf"** dan tautan sekunder **"Jadwalkan"**.
- **Primary Action:** **"Simpan Draf"**.
- **Komponen:** `PrivacyChecklistBox`, `SelectField`, `TextAreaField`, `PrimaryButton`, `SecondaryButton`.

### S3: Jadwal & Kampanye
- **Hierarki:**
  1. **Header & Pengalih Tampilan:** Judul *"Jadwal & Kampanye"* + pengalih tampilan **Mingguan / Bulanan** + filter **Semua / Instagram / TikTok**.
  2. **Kalender Jadwal:** Di mobile tampil sebagai daftar hari vertikal per minggu (*Senin–Minggu*) agar tidak sempit; di tablet/desktop tampil sebagai grid kalender 7 kolom. Setiap item menunjukkan kanal, status, dan jam produksi aman (di luar jam ramai).
  3. **Aturan Urutan IG → TikTok:** Penanda visual halus bila konten TikTok belum memiliki induk jadwal Instagram.
  4. **Bagian Kampanye Aktif (di bawah atau tab sekunder):** Pelacak *Mini Bricks Competition* (20 Nov–20 Des) dan *Persiapan Video Ulang Tahun ke-2* serta *Konfirmasi Menu Baru Desember*.
- **Primary Action:** **"Tambah ke Jadwal"**.
- **Komponen:** `SegmentedControl` (Mingguan/Bulanan), `CalendarDayRow` / `CalendarGrid`, `ScheduleCard`, `ProductionTimeTag`, `CampaignTrackerCard`.

### S4: Interaksi & Evaluasi
- **Hierarki:**
  1. **Header:** Judul *"Interaksi & Evaluasi"* + catatan privasi (*"Hanya ringkasan tema; tanpa nomor telepon atau percakapan privat"*).
  2. **Ringkasan Masukan (DM, Komentar, Ulasan):** Dikelompokkan per tema (misalnya *"Pertanyaan menu baru"*, *"Masukan jam buka"*, *"Komentar soal frekuensi AI"*).
  3. **Daftar Repost Aman (KOL / Kolaborator / Unggahan Mandiri Pelanggan):** Daftar konten yang sudah memiliki izin/diunggah publik oleh KOL atau pelanggan sendiri, dengan tombol **"Jadikan Bahan Evaluasi"** atau **"Tandai Sudah Di-repost"**.
- **Primary Action:** **"Catat Evaluasi Baru"**.
- **Komponen:** `PrivacyBanner`, `FeedbackThemeRow`, `RepostPermissionCard`, `PrimaryButton`.

### S-AI: Panel Asisten (Bottom Sheet / Side Panel)
- **Hierarki:**
  1. **Header Panel:** Nama **"Asisten"** + subteks *"Bantu ide, script, dan caption. Tetap cek sebelum unggah."* + tombol tutup.
  2. **Pengingat Batasan Aktif:** Pil kecil di atas percakapan: *"Tanpa wajah pelanggan · Info terkonfirmasi kedai"*.
  3. **Area Percakapan & Saran Cepat:** Balasan singkat terstruktur (Hook / Script / Caption) dengan tombol **"Salin ke Draf"** dan **"Edit Sendiri"** pada setiap keluaran.
  4. **Input Bawah:** Kolom ketik teks + tombol kirim + tombol mikrofon opsional (*Voice*) dengan label jelas.
- **Primary Action:** **"Kirim"** (saat mengetik) / **"Salin ke Draf"** (pada hasil Asisten).

---

## 7. Component Library (Komponen Reusable, Variant & State)

| Komponen | Variant | State yang Didukung |
| :--- | :--- | :--- |
| **BottomNav / SideRail** | Mobile (Bottom 4 item), Tablet/Desktop (Left Rail 4 item) | `default`, `active` (teks tebal + indikator garis coklat), `focus-visible` |
| **PrimaryButton** | `solid` (`#4A3228`), `full-width` (mobile) | `default`, `hover`, `pressed`, `disabled`, `loading` (teks *"Menyimpan..."*) |
| **SecondaryButton** | `outline` (`#E5DDD2`), `ghost` (teks coklat) | `default`, `hover`, `pressed`, `disabled` |
| **StatusBadge** | `ide` (krem netral), `draft` (terakota lembut), `siap` (zaitun lembut), `terunggah` (zaitun solid) | `default` (selalu berpasangan ikon/titik + teks agar tidak bergantung warna) |
| **ChannelTag** | `instagram` (label: IG · Info/Kegiatan/Promo), `tiktok` (label: TikTok · Edukasi/Live/Variasi) | `default`, `pending-ig` (garis putus-putus jika TikTok dijadwalkan sebelum IG) |
| **PrivacyBanner** | `reminder` (garis kiri terakota), `checklist` (dengan checkbox izin publikasi), `confirmed-data` (peringatan data belum dikonfirmasi pemilik) | `unchecked`, `checked`, `warning` |
| **DraftCard** | `compact` (Beranda), `full` (Ide & Draf) | `default`, `hover`, `selected`, `needs-permission` |
| **ScheduleItem** | `mobile-row`, `calendar-chip` | `default`, `conflict-warning` (jika jam produksi beririsan jam ramai kedai), `completed` |
| **CampaignTrackerCard** | `active` (Mini Bricks & Ultah ke-2), `needs-confirmation` (Menu baru Desember) | `default`, `deadline-near` (< 14 hari menuju 20 Des) |
| **AssistantPanel** | `bottom-sheet` (mobile), `side-panel` (tablet/desktop) | `collapsed`, `open-idle`, `generating`, `result-ready`, `error` |

---

## 8. State per Screen Kunci

| Layar | Empty | Loading | Error | Success | Offline |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **S1 Beranda** | *"Belum ada jadwal minggu ini. Mulai dengan satu konten Instagram."* + tombol **"Jadwalkan Konten"**. | *Skeleton* krem `#F3EDE3` setinggi kartu (tanpa spinner mencolok). | Banner tipis: *"Gagal memuat ringkasan. Coba muat ulang."* + tombol **"Muat Ulang"**. | Ringkasan tampil; toast singkat saat status diperbarui. | Banner atas: *"Sedang offline. Menampilkan data terakhir di perangkat."* (baca tetap bisa). |
| **S2 Ide & Draf** | *"Belum ada draf tersimpan. Tulis ide singkat atau minta bantuan Asisten."* | 3 kartu *skeleton* berjajar vertikal. | *"Draf tidak dapat dimuat."* + tombol coba lagi. | Toast *"Draf disimpan"* setelah edit manual. | Draft baru tetap bisa ditulis dan disimpan sementara di perangkat (*"Disimpan lokal, menunggu koneksi"*). |
| **S3 Jadwal & Kampanye** | *"Minggu ini masih kosong. Pilih tanggal untuk mulai menjadwalkan."* | *Skeleton* baris kalender mingguan. | *"Jadwal gagal diperbarui. Perubahan belum tersimpan."* | Toast *"Dijadwalkan ke [Tanggal] ([Kanal])"*. | Kalender tetap terbaca; tombol tambah jadwal memberi info *"Butuh koneksi untuk sinkron jadwal tim"*. |
| **S-AI Panel Asisten** | 3 tombol ide siap pakai (contoh: *"Video Ultah ke-2 tanpa wajah tamu"*). | Teks tenang: *"Asisten sedang menyusun draf..."* | *"Asisten sedang sibuk. Anda tetap bisa menulis draf manual."* | Output tampil dengan tombol **"Salin ke Draf"**. | Input Asisten dinonaktifkan dengan pesan: *"Asisten butuh koneksi internet. Gunakan editor manual di sebelah."* |

---

## 9. Responsive Behaviour

Desain menerapkan pendekatan **mobile-first** karena Mas Dias dan barista paling sering mengakses aplikasi melalui HP di sela jam kerja.

- **Mobile (`< 768px`, target utama `390px`):**
  - Navigasi: *Bottom Navigation Bar* tetap di bawah (maksimal 4 menu: *Beranda, Ide & Draf, Jadwal, Evaluasi*), tinggi area sentuh minimal `48px`.
  - Layout: 1 kolom tunggal, **maksimal 1 kartu per baris**, margin horizontal `16px`.
  - Kalender (S3): Tampilan daftar mingguan vertikal (*Senin s/d Minggu*) agar mudah digulir satu tangan.
  - Asisten (S-AI): *Bottom sheet* setinggi `75%–85%` layar yang bisa ditarik turun (*drag handle*).
- **Tablet (`768px – 1023px`):**
  - Navigasi: *Left Navigation Rail* ringkas (`72px` ikon + label pendek) agar area konten lebih lega.
  - Layout: Konten utama di tengah (`max-width: 680px`), atau 2 kolom untuk daftar draf & pratinjau.
  - Kalender (S3): Bisa beralih antara tampilan mingguan dan grid bulanan 7 kolom.
  - Asisten (S-AI): *Side drawer* dari kanan (`360px`).
- **Desktop (`>= 1024px`, target `1280px`):**
  - Navigasi: *Left Sidebar* tetap (`220px`) dengan nama kedai di atas dan 4 menu utama.
  - Layout: *Max-width* area kerja `1040px` agar baris teks tetap nyaman dibaca (maksimal ~65 karakter per baris).
  - Asisten (S-AI): *Side panel* sejajar di sisi kanan (`380px`) yang mendorong atau berdampingan dengan Editor Draf (S2-A) maupun Kalender (S3), sehingga Mas Dias bisa menyunting draf sambil melihat saran Asisten secara bersamaan.

---

## 10. Accessibility (Aksesibilitas)

1. **Rasio Kontras Warna:**
   - Seluruh teks utama (`#2C221E`) dan teks sekunder (`#5C4D45`) di atas krem (`#FAF7F2`) dan putih (`#FFFFFF`) melampaui standar **WCAG 2.1 AA** (`>= 4.5:1`), bahkan mencapai level AAA (`> 7:1`) untuk keterbacaan di pencahayaan kedai yang redup atau layar HP di luar ruangan.
   - Status dan lencana selalu menggabungkan **warna + label teks** (misalnya lencana *Siap* bertuliskan `"Siap"` dengan latar zaitun redup), tidak pernah hanya titik warna tanpa teks.
2. **Focus Order & Keyboard Navigation:**
   - Urutan *Tab* mengikuti alur baca alami: Navigasi utama → Judul & Aksi Utama → Daftar/Kalender → Tombol Asisten.
   - Saat *Bottom Sheet* / *Side Panel* Asisten terbuka, fokus otomatis berpindah ke dalam panel (*focus trap*), dan menekan tombol `Esc` menutup panel lalu mengembalikan fokus ke tombol pemicu **"Buka Asisten"**.
   - Indikator fokus jelas menggunakan `outline: 2px solid #4A3228; outline-offset: 2px` pada `:focus-visible`.
3. **Kebutuhan ARIA & Semantik HTML:**
   - Landmark semantik: `<nav aria-label="Menu Utama">`, `<main>`, dan `<aside aria-label="Asisten Konten" role="dialog" aria-modal="true">` saat panel Asisten terbuka.
   - Elemen dinamis seperti toast penyimpanan dan respons Asisten menggunakan `aria-live="polite"` agar terbaca oleh pembaca layar tanpa memotong aktivitas pengguna.
   - Semua tombol ikon (tutup panel, mikrofon opsional, navigasi minggu kalender) wajib memiliki `aria-label` berbahasa Indonesia yang deskriptif (contoh: `aria-label="Minggu berikutnya"`).
   - Ukuran target sentuh (*touch target*) minimal `44x44px` di semua perangkat untuk kenyamanan penggunaan satu tangan di bar kedai.
