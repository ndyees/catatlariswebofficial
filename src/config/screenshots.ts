import type { ProductScreenshot } from "@/types/content";

/**
 * Daftar screenshot aktual aplikasi Catat Laris (format WebP teroptimasi).
 */
export const PRODUCT_SCREENSHOTS: ProductScreenshot[] = [
  {
    id: "dashboard",
    title: "Dashboard Harian",
    caption:
      "Ringkasan omzet bersih hari ini, pembayaran diterima, sisa tagihan, pengeluaran, tombol buka kasir cepat, serta mode privasi nominal.",
    module: "Dashboard",
    platform: "Android",
    src: "/screenshots/dashboard.webp",
    width: 520,
    height: 1125,
    alt: "Tangkapan layar Dashboard Catat Laris menampilkan omzet bersih, pembayaran diterima, dan pengeluaran hari ini",
  },
  {
    id: "kasir",
    title: "Kasir Digital (POS)",
    caption:
      "Katalog menu dengan pencarian cepat, filter kategori Makanan & Minuman, serta indikator stok tersedia, menipis, hingga habis secara langsung.",
    module: "Kasir",
    platform: "Android",
    src: "/screenshots/kasir.webp",
    width: 520,
    height: 1125,
    alt: "Tangkapan layar Kasir Catat Laris menampilkan daftar menu dengan pencarian, kategori, dan status stok",
  },
  {
    id: "keuangan",
    title: "Rekap Keuangan",
    caption:
      "Filter periode Hari Ini, Minggu Ini, Bulan Ini, atau Khusus, pencatatan pemasukan lain, ringkasan omzet & HPP, serta tombol ekspor PDF dan Excel.",
    module: "Keuangan",
    platform: "Android",
    src: "/screenshots/keuangan.webp",
    width: 520,
    height: 1125,
    alt: "Tangkapan layar Keuangan Catat Laris menampilkan filter periode, ekspor PDF/Excel, omzet bersih, dan HPP",
  },
  {
    id: "kalkulator",
    title: "Kalkulator Laba & BEP",
    caption:
      "Simulasi laba per produk, margin keuntungan (%), target harga jual, BEP, dan skenario bisnis yang terpisah dari laporan keuangan aktual.",
    module: "Kalkulator",
    platform: "Android",
    src: "/screenshots/kalkulator.webp",
    width: 520,
    height: 1125,
    alt: "Tangkapan layar Kalkulator Laba Catat Laris menampilkan perhitungan harga jual, modal, laba per produk, dan margin",
  },
  {
    id: "produk",
    title: "Produk & Kategori",
    caption:
      "Kelola daftar menu, harga jual, harga modal opsional, status aktif/nonaktif, kategori, serta pengaturan pelacakan stok per produk.",
    module: "Produk & Kategori",
    platform: "Android",
    src: "/screenshots/produk.webp",
    width: 520,
    height: 1125,
    alt: "Tangkapan layar Produk dan Kategori Catat Laris menampilkan daftar menu beserta harga jual, modal, dan status stok",
  },
  {
    id: "inventori",
    title: "Inventori & Stok",
    caption:
      "Pantau jumlah produk dilacak, peringatan stok menipis & habis, atur stok opname, serta sakelar pelacakan stok opsional per produk.",
    module: "Inventori & Stok",
    platform: "Android",
    src: "/screenshots/inventori.webp",
    width: 520,
    height: 1125,
    alt: "Tangkapan layar Inventori dan Stok Catat Laris menampilkan ringkasan stok menipis, stok habis, dan kontrol stok per produk",
  },
  {
    id: "backup",
    title: "Backup & Restore",
    caption:
      "Cadangan lokal manual dengan opsi enkripsi AES-256 serta pengaturan backup otomatis harian, 3 hari, atau 7 hari saat aplikasi aktif.",
    module: "Backup & Restore",
    platform: "Android",
    src: "/screenshots/backup.webp",
    width: 520,
    height: 1125,
    alt: "Tangkapan layar Backup dan Restore Catat Laris menampilkan opsi enkripsi AES-256 dan backup otomatis berkala",
  },
  {
    id: "pengaturan",
    title: "Pengaturan & Keamanan PIN",
    caption:
      "Kelola profil toko, aktivasi keamanan PIN 6 digit, metode pembayaran (Tunai, Transfer Bank, QRIS), dan tema Terang/Gelap/Sistem.",
    module: "Pengaturan",
    platform: "Android",
    src: "/screenshots/pengaturan.webp",
    width: 520,
    height: 1125,
    alt: "Tangkapan layar Pengaturan Catat Laris menampilkan profil toko, keamanan PIN, metode pembayaran, dan pilihan tema",
  },
];
