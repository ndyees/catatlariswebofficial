# Content Management Guide — Catat Laris Official Website

Panduan ini menjelaskan cara memperbarui dokumentasi, FAQ, screenshot aplikasi, dan informasi rilis tanpa harus mengubah logika inti situs.

## 1. Menambahkan Screenshot Aplikasi Aktual

Saat ini situs belum menyertakan file screenshot mentah aplikasi agar tidak menampilkan gambar rekayasa. Untuk menambahkan tangkapan layar asli:

1. Simpan gambar berformat `.webp` atau `.png` (resolusi jernih, misal `1600x1000`) ke folder `public/screenshots/`.
2. Buka `src/config/screenshots.ts` dan daftarkan entri baru pada array `PRODUCT_SCREENSHOTS`:
   ```ts
   export const PRODUCT_SCREENSHOTS: ProductScreenshot[] = [
     {
       id: "kasir-desktop",
       title: "Layar Kasir Digital",
       caption: "Pencatatan pesanan dan keranjang cepat di Windows",
       module: "Kasir",
       platform: "Windows",
       src: "/screenshots/kasir-desktop.webp",
       width: 1600,
       height: 1000,
       alt: "Tampilan layar Kasir Digital Catat Laris di Windows",
     },
   ];
   ```
3. Komponen `ScreenshotGallery` di halaman Beranda (`/`) dan Fitur (`/features`) akan otomatis beralih menampilkan galeri tangkapan layar asli tersebut.

## 2. Menambah atau Mengubah Artikel Dokumentasi (`/docs`)

- Seluruh artikel tersimpan sebagai berkas Markdown di `src/content/docs/*.md`.
- Setiap file menggunakan frontmatter YAML:
  ```yaml
  ---
  title: "Judul Panduan"
  description: "Ringkasan singkat untuk kartu & meta SEO."
  category: "Operasional"
  order: 14
  ---
  ```
- Nama file menjadi slug URL (`/docs/<nama-file>`), otomatis muncul di `DocsSidebar`, navigasi sebelumnya/berikutnya, dan `sitemap.xml`.

## 3. Memperbarui FAQ (`/faq`)

- Edit kategori atau daftar pertanyaan di `src/content/faq/faq-data.ts`.
- Atur `featured: true` pada item yang ingin ditampilkan juga di pratinjau FAQ halaman Beranda.

## 4. Memperbarui Versi & Changelog

- Tidak perlu mengedit kode situs setiap kali merilis versi baru aplikasi.
- Cukup publikasikan rilis baru beserta aset `.exe`, `.apk`, dan/atau `.ipa` di **GitHub Releases** repositori `ndyees/catatlaris`. Situs akan menyegarkan data secara otomatis sesuai interval `GITHUB_REVALIDATE_SECONDS` (default 5 menit).
