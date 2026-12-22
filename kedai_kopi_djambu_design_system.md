---
name: "Kedai Kopi Djambu — Ruang Pengurus"
description: "Warm, paper-and-wood editorial design system for Kedai Kopi Djambu's internal content planner and assistant."
---

## Overview

Sistem desain ini dirancang untuk **Asisten Konten Kedai Kopi Djambu** (Jl. Mas Suharto No. 16, Lempuyangan, Yogyakarta)—web app internal khusus Mas Dias (pemilik) dan barista. Estetika mengusung **Editorial Minimalism** yang hangat, tenang, dan membumi layaknya meja kayu jati dan buku catatan kertas krem di kedai kopi pagi hari. Tidak ada nuansa startup teknologi, gradien mencolok, *glassmorphism*, ikon robot/sparkle, atau tata letak padat. Setiap layar dirancang agar pengurus dapat menyelesaikan tugas dalam 30 detik di sela jam kerja, dengan pengingat privasi pelanggan yang selalu terlihat jelas.

## Colors

Palet berbasis kertas krem hangat (`#FAF7F2`) dan kopi sangrai (`#4A3228`) agar nyaman dibaca di pencahayaan kedai yang hangat maupun di luar ruangan. Satu aksen terakota lembut (`#B85D3B`) dan hijau zaitun redup (`#4E6B50`) digunakan khusus untuk status konten, kampanye, dan pengingat privasi—bukan untuk dekorasi.

```yaml
colors:
  primary: "#7A4426"
  on-primary: "#FFFFFF"
  primary-hover: "#5E331B"
  accent: "#D46234"
  on-accent: "#060606"
  accent-soft: "#FDEEE7"
  on-accent-soft: "#241914"
  olive: "#3D6E48"
  on-olive: "#FFFFFF"
  olive-soft: "#E9F4EC"
  on-olive-soft: "#241914"
  error: "#B53D2C"
  on-error: "#FFFFFF"
  outline: "#DDD1C2"
  light:
    surface: "#FFFDF9"
    on-surface: "#241914"
    surface-card: "#FFFFFF"
    on-surface-card: "#241914"
    surface-subtle: "#FBF3E8"
    on-surface-subtle: "#59463B"
    muted: "#78655B"
```

## Typography

Sistem menggunakan maksimal 2 font dari Google Fonts: **Lora** (serif humanis yang tenang untuk judul, terasa seperti buku catatan dan menu cetak kedai) dipasangkan dengan **DM Sans** (sans-serif bersih dan sangat terbaca untuk teks antarmuka Bahasa Indonesia serta angka jadwal/rupiah dengan `tabular-nums`).

```yaml
typography:
  display-md:
    fontFamily: "Lora"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Lora"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  headline-md:
    fontFamily: "Lora"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
```

## Layout & Spacing

Tata letak menggunakan pendekatan **mobile-first** (target utama 390px dengan *bottom navigation* 4 menu) yang beradaptasi menjadi *left navigation rail* pada tablet (768px+) dan *left sidebar* tetap pada desktop (1280px, *max-width* area kerja 1040px). Di mobile, maksimal satu kartu informasi per baris. Pengelompokan bagian menggunakan jarak vertikal lega dan garis tipis `1px` tanpa kotak bertumpuk.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

Permukaan aplikasi hampir sepenuhnya datar (*flat editorial*), membedakan hierarki melalui perbedaan nada krem (`#FAF7F2` vs `#FFFFFF` vs `#F3EDE3`) dan garis tipis `1px solid #E5DDD2`. Tidak ada bayangan tebal pada kartu. Satu-satunya elevasi halus (`0 -4px 20px rgba(44, 34, 30, 0.08)`) hanya dipakai pada *bottom sheet* atau *side panel* Asisten agar terasa seperti selembar kertas catatan yang diletakkan di atas meja.

## Shapes

Sudut membulat lembut dan konsisten untuk menghindari kesan kaku maupun terlalu main-main: `4px` untuk lencana status, `8px` untuk tombol dan kolom input, `12px` untuk kartu konten dan panel Asisten, serta `9999px` untuk pil filter.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Gerakan bersifat cepat, tenang, dan fungsional—tanpa animasi berulang atau dekoratif. Perubahan status tombol dan tab selesai dalam `120ms`, sedangkan panel Asisten (*bottom sheet* / *side panel*) masuk dengan kurva perlambatan `220ms` dan menghormati `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Bahasa & Nada:** Bahasa Indonesia yang santai, sopan, hangat, dan langsung ke inti. Selalu sebut **"Asisten"** (bukan AI, bot, atau *AI-powered*).
- **Kapitalisasi:** *Sentence case* untuk kalimat penjelas dan pesan pengingat; *Title Case* ringkas untuk judul layar, nama kampanye, dan label tombol utama.
- **Label Aksi:** Gunakan kata kerja spesifik hasil, seperti *"Jadwalkan Konten"*, *"Simpan Draf"*, *"Salin ke Draf"*, *"Buka Asisten"*.
- **Privasi & Konfirmasi:** Setiap pengingat privasi dan status konfirmasi pemilik ditulis singkat dan tegas tanpa bahasa hukum yang kaku (contoh: *"Hindari wajah & keramaian pelanggan. Fokus ke suasana kedai atau barista."*).
- **Format Angka & Tanggal:** Gunakan format Indonesia (`Rp75.000`, `Rp500.000`, `20 Des 2026`, `09.00–10.00 WIB`) dengan `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
