# Design System — Catat Laris Official Website

Situs resmi Catat Laris mengusung arah visual **Premium SaaS dengan Warm Minimalism** yang selaras dengan identitas merek aplikasi Catat Laris.

## Palet Warna Resmi

| Peran | Nama | Kode Hex | Penggunaan |
| :--- | :--- | :--- | :--- |
| Primary | Dark Brown | `#542A18` | Heading utama, tombol primer, teks penekanan |
| Primary Secondary | Coffee Brown | `#87451F` | Ikon aksen, tautan interaktif, sub-heading |
| Accent | Caramel | `#C77A36` | Focus ring aksesibilitas, aksen highlight halus |
| Surface Tint | Warm Cream | `#FFF0D8` | Latar badge, section sekunder, hover lembut |
| Supporting | Soft Beige | `#E8D3B5` | Border badge/ikon, garis timeline |
| Canvas | Warm White | `#FFFCF7` | Latar halaman utama |
| Elevated Surface | Pure White | `#FFFFFF` | Kartu konten, kartu unduhan, panel artikel |
| Secondary Text | Warm Muted | `#78695F` | Paragraf pendukung, metadata, label |
| Hairline Border | Warm Border | `#E9DED1` | Garis pemisah kartu, navbar, footer, tabel |

## Tipografi

- **Heading:** `Plus Jakarta Sans` (weight 500, 600, 700, 800), letter-spacing `-0.02em`.
- **Body:** `Inter` (weight 400, 500, 600), line-height nyaman untuk pembacaan panjang.
- **Angka & Data:** Menggunakan `tabular-nums` dan monospace untuk versi, ukuran berkas, tanggal rilis, dan checksum SHA-256.

## Komponen Reusable Utama (`src/components/shared/`)

- `PrimaryButton` / `SecondaryButton` / `Button` (`button.tsx`)
- `BrandLogo` (`brand-logo.tsx`) — menggunakan logo resmi Catat Laris tanpa distorsi
- `FeatureCard` (`feature-card.tsx`)
- `DownloadCard` (`src/components/download/download-card.tsx`)
- `ScreenshotGallery` (`screenshot-gallery.tsx`)
- `PlatformBadge` (`platform-badge.tsx`) & `VersionBadge` (`version-badge.tsx`)
- `FaqAccordion` (`faq-accordion.tsx`)
- `ChangelogTimeline` (`src/components/changelog/changelog-timeline.tsx`)
- `Breadcrumb` (`breadcrumb.tsx`), `SectionHeading` (`section-heading.tsx`), `CtaSection` (`cta-section.tsx`)
- `EmptyState` (`empty-state.tsx`), `ErrorState` (`error-state.tsx`), `LoadingSkeleton` (`loading-skeleton.tsx`)

## Aksesibilitas & Gerakan

- Tautan *skip-to-content* (`Lewati ke konten utama`) tersedia pada `RootLayout`.
- Focus ring terlihat jelas (`2px solid #C77A36`) di seluruh tombol, tautan, dan input.
- Menghormati preferensi sistem `prefers-reduced-motion` baik pada CSS maupun `motion/react`.
