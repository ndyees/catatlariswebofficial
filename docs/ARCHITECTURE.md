# Architecture — Catat Laris Official Website

Website resmi **Catat Laris** dibangun menggunakan **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS** dengan pendekatan **Server Components first** agar performa optimal, SEO kuat, dan integrasi GitHub Releases berjalan aman di sisi server.

## Struktur Direktori

```text
src/
├── app/                         # Next.js App Router (halaman, metadata, sitemap, robots)
│   ├── page.tsx                 # Beranda (/)
│   ├── download/                # Pusat Unduhan (/download) + loading skeleton
│   ├── features/                # Fitur (/features)
│   ├── docs/                    # Dokumentasi (/docs & /docs/[slug])
│   ├── changelog/               # Riwayat Rilis (/changelog) + loading skeleton
│   ├── faq/                     # Pertanyaan Umum (/faq)
│   ├── about/                   # Tentang Catat Laris (/about)
│   ├── contact/                 # Kontak & Dukungan (/contact)
│   ├── privacy-policy/          # Kebijakan Privasi (/privacy-policy)
│   ├── terms/                   # Syarat & Ketentuan (/terms)
│   ├── sitemap.ts               # Sitemap dinamis
│   ├── robots.ts                # Konfigurasi robots.txt
│   └── not-found.tsx            # Halaman 404
├── components/
│   ├── layout/                  # Footer
│   ├── navigation/              # Navbar & MobileNav (Radix Dialog)
│   ├── landing/                 # HeroDeviceShowcase (tangkapan layar aktual aplikasi)
│   ├── download/                # DownloadCard & ChecksumCopy
│   ├── changelog/               # ChangelogTimeline
│   ├── docs/                    # DocsSidebar & DocsMarkdown
│   ├── faq/                     # FaqBrowser
│   ├── contact/                 # IssueComposer (validasi Zod)
│   └── shared/                  # Button, FeatureCard, ScreenshotGallery, Badges, FAQ Accordion, dll.
├── config/
│   ├── site.ts                  # Konfigurasi merek, URL situs, env, spesifikasi platform
│   └── screenshots.ts           # Manifest screenshot aktual aplikasi
├── content/
│   ├── docs/                    # 13 artikel dokumentasi Markdown (.md)
│   ├── faq/                     # Data FAQ terstruktur per kategori
│   └── features/                # Data fitur berbasis manfaat pengguna
├── lib/
│   ├── github/                  # Integrasi GitHub Releases server-side
│   │   ├── client.ts            # Validasi env Zod + fetch GitHub REST API + error handling
│   │   ├── asset-mapper.ts      # Aturan pemetaan varian aset (.exe, .apk, .ipa) & SHA-256
│   │   └── releases.ts          # Resolver unduhan terbaru per platform & riwayat changelog
│   ├── docs.ts                  # Loader Markdown dokumentasi (gray-matter)
│   └── utils.ts                 # Utilitas format ukuran, tanggal ID, versi, cn()
└── types/
    ├── release.ts               # Tipe data rilis GitHub & unduhan platform
    └── content.ts               # Tipe data dokumentasi, FAQ, dan screenshot
```

## Prinsip Arsitektur

1. **Pemisahan Server vs Client:** Seluruh pengambilan data GitHub API, pembacaan file Markdown dokumentasi, dan penyusunan metadata SEO dijalankan pada **Server Components**. Client Components (`"use client"`) dibatasi pada interaksi yang benar-benar memerlukannya (navigasi aktif, drawer mobile, salin checksum, filter/pencarian FAQ & docs, akordeon, dan form composer berbasis Zod).
2. **Keamanan Kredensial:** Variabel `GITHUB_TOKEN` (opsional) hanya dibaca di sisi server (`src/lib/github/client.ts`) dan tidak pernah diekspos ke browser.
3. **Resiliensi & Fallback:** Setiap halaman yang bergantung pada GitHub API memiliki penanganan eksplisit untuk kegagalan jaringan, rate limit, rilis kosong, atau aset platform yang belum tersedia.
