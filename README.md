# Catat Laris — Official Website

Website resmi untuk **Catat Laris**, aplikasi Point of Sale (POS) dan manajemen keuangan usaha gratis berkonsep *offline-first* untuk UMKM kuliner di Indonesia.

> *"Catat Penjualan, Pantau Keuntungan, Kembangkan Usaha."*

## Fitur Utama Website

- **Landing Page Premium (`/`)** — Identitas visual hangat khas Catat Laris, pratinjau antarmuka interaktif, proposisi nilai, fitur utama, langkah mulai, dukungan platform, dan pratinjau FAQ.
- **Pusat Unduhan Berbasis GitHub Releases (`/download`)** — Mengambil versi terbaru, ukuran berkas, tanggal rilis, checksum SHA-256, dan tautan unduhan langsung dari GitHub Releases resmi untuk **Windows (`.exe`)**, **Android (`.apk`)**, dan **iOS (`.ipa`)**.
- **Halaman Fitur (`/features`)** — Penjelasan manfaat nyata tiap modul: Kasir Digital, Dashboard, Manajemen Produk, Rekap Keuangan, Kalkulator Laba, Inventori, Refund, serta Backup & Restore.
- **Sistem Dokumentasi Markdown (`/docs`)** — 13 panduan terverifikasi dengan pencarian sidebar, breadcrumbs, dan navigasi antar artikel.
- **Riwayat Rilis (`/changelog`)** — Timeline rilis langsung dari GitHub Releases lengkap dengan catatan rilis dan daftar berkas.
- **FAQ Terkategori (`/faq`)** — 8 kategori pertanyaan dengan pencarian langsung dan akordeon aksesibel.
- **Tentang, Kontak, & Legal (`/about`, `/contact`, `/privacy-policy`, `/terms`)** — Informasi transparan tanpa klaim rekayasa, termasuk penyusun laporan GitHub Issues tervalidasi Zod.
- **SEO & Aksesibilitas** — Metadata per halaman, Open Graph, Twitter Card, `SoftwareApplication` JSON-LD, `sitemap.xml`, `robots.txt`, navigasi keyboard, dan dukungan `prefers-reduced-motion`.

## Teknologi

- **Next.js 15 (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4**
- **Radix UI Primitives** (Accordion, Dialog, Slot) + **Lucide React**
- **Motion** untuk transisi ringan yang menghormati *reduced motion*
- **Zod** untuk validasi environment & input formulir
- **Gray Matter** + **React Markdown** + **Remark GFM** untuk dokumentasi & changelog

## Instalasi & Pengembangan Lokal

```bash
# 1. Pasang dependensi
npm install

# 2. Salin contoh konfigurasi environment
cp .env.example .env.local

# 3. Jalankan server pengembangan
npm run dev
```

Buka `http://localhost:3000` di browser Anda.

## Environment Variables

Lihat [`.env.example`](.env.example) untuk daftar lengkap:

- `GITHUB_OWNER` (default: `ndyees`)
- `GITHUB_REPO` (default: `catatlaris`)
- `GITHUB_TOKEN` *(opsional, server-side)*
- `GITHUB_REVALIDATE_SECONDS` *(opsional, default: `300`)*
- `NEXT_PUBLIC_SITE_URL` *(opsional, otomatis mendeteksi URL Vercel)*
- `NEXT_PUBLIC_SUPPORT_EMAIL` *(opsional, placeholder terkonfigurasi bila kosong)*
- `NEXT_PUBLIC_LEGAL_OWNER` *(opsional, placeholder terkonfigurasi bila kosong)*

## Perintah Build & Validasi

```bash
npm run typecheck   # Cek tipe TypeScript
npm run lint        # Cek aturan ESLint Next.js
npm run build       # Build produksi
npm run start       # Jalankan hasil build produksi
```

## Dokumentasi Proyek

- [Arsitektur Situs](docs/ARCHITECTURE.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Integrasi GitHub Releases](docs/GITHUB_INTEGRATION.md)
- [Panduan Deployment Vercel](docs/DEPLOYMENT.md)
- [Pengelolaan Konten & Screenshot](docs/CONTENT_MANAGEMENT.md)
