export interface FeatureDetail {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  benefitHeadline: string;
  description: string;
  highlights: string[];
  docSlug: string;
}

export const CORE_FEATURES: FeatureDetail[] = [
  {
    id: "kasir",
    title: "Kasir Digital (Point of Sale)",
    shortTitle: "Kasir Digital",
    summary:
      "Catat pesanan Dine-in, Takeaway, atau Delivery dengan cepat, atur varian & diskon, terima pembayaran penuh/sebagian, dan cetak struk PDF 80mm.",
    benefitHeadline: "Layani pembeli lebih cepat tanpa antrean panjang",
    description:
      "Dirancang untuk alur kerja warung dan kedai yang sibuk. Cari menu dengan cepat, kelola keranjang dalam satu layar di desktop atau bilah keranjang ringkas di ponsel, pilih metode bayar, dan bagikan struk PDF 80mm meski tanpa koneksi internet.",
    highlights: [
      "Dukungan tipe pesanan Dine-in, Takeaway, dan Delivery.",
      "Pilihan status pembayaran Lunas, Sebagian (DP), dan Belum Lunas (piutang).",
      "Dukungan varian menu, modifier tambahan, diskon, biaya tambahan, dan catatan pesanan.",
      "Cetak atau bagikan struk PDF 80mm secara offline.",
    ],
    docSlug: "transaksi-kasir",
  },
  {
    id: "dashboard",
    title: "Dashboard Ringkasan Usaha",
    shortTitle: "Dashboard",
    summary:
      "Pantau omzet bersih hari ini, kas masuk, piutang, pengeluaran, estimasi laba bersih, tren 7 hari, serta menu terlaris dalam satu layar.",
    benefitHeadline: "Lihat kesehatan usaha hari ini dalam hitungan detik",
    description:
      "Setiap transaksi dan pengeluaran langsung terangkum otomatis dari database lokal. Dilengkapi tombol sembunyikan nominal agar angka keuangan tetap terjaga saat layar dilihat orang lain di area kasir.",
    highlights: [
      "Ringkasan KPI harian: Omzet Bersih, Kas Diterima, Sisa Tagihan, Pengeluaran, dan Estimasi Laba.",
      "Grafik tren 7 hari terakhir yang membandingkan omzet dan pengeluaran.",
      "Daftar produk terlaris 30 hari terakhir dan peringatan stok menipis.",
      "Mode privasi sembunyikan nominal Rupiah sekali ketuk.",
    ],
    docSlug: "memulai",
  },
  {
    id: "keuangan",
    title: "Rekap Keuangan & Ekspor Laporan",
    shortTitle: "Rekap Keuangan",
    summary:
      "Pembukuan sederhana UMKM yang memisahkan omzet vs kas diterima, menghitung HPP & laba bersih, serta mendukung ekspor PDF dan Excel (.xlsx).",
    benefitHeadline: "Pembukuan rapi tanpa pusing menyusun rumus manual",
    description:
      "Catat Laris memisahkan nilai omzet penjualan dari uang kas yang benar-benar diterima, mencatat pengeluaran operasional per kategori, dan menghitung HPP berdasarkan snapshot harga modal saat transaksi terjadi.",
    highlights: [
      "Filter periode Hari Ini, Minggu Ini, Bulan Ini, hingga rentang tanggal khusus.",
      "Pencatatan pengeluaran operasional dan pemasukan lain di luar kasir.",
      "Perhitungan HPP jujur dengan indikator kelengkapan data modal.",
      "Ekspor langsung ke laporan PDF siap cetak dan Excel (.xlsx) 3 sheet.",
    ],
    docSlug: "laporan-keuangan",
  },
  {
    id: "kalkulator",
    title: "Kalkulator Laba & BEP",
    shortTitle: "Kalkulator Laba",
    summary:
      "Hitung margin keuntungan, rekomendasi harga jual target, titik impas (BEP), dan simulasi perubahan modal tanpa mengganggu laporan aktual.",
    benefitHeadline: "Tentukan harga jual yang sehat sebelum menu diluncurkan",
    description:
      "Mode simulasi bisnis yang terpisah dari pembukuan nyata. Anda dapat menarik data dari katalog produk untuk menguji dampak kenaikan harga bahan baku atau menentukan target margin keuntungan yang tepat.",
    highlights: [
      "Hitung laba per unit, margin (%), estimasi laba harian, dan estimasi bulanan.",
      "Rekomendasi harga jual minimal berdasarkan target margin keuntungan.",
      "Kalkulator Break-Even Point (BEP) dalam jumlah unit dan omzet minimal.",
      "Simulasi skenario perubahan harga jual atau biaya modal serta riwayat simulasi.",
    ],
    docSlug: "laporan-keuangan",
  },
  {
    id: "produk",
    title: "Manajemen Produk & Kategori",
    shortTitle: "Manajemen Produk",
    summary:
      "Kelola daftar menu, kategori, foto produk, varian ukuran/rasa, modifier tambahan, dan harga modal opsional tanpa merusak riwayat lama.",
    benefitHeadline: "Katalog menu fleksibel mengikuti kebutuhan dapur",
    description:
      "Atur seluruh menu makanan dan minuman dengan struktur kategori yang rapi. Perubahan harga atau penghapusan menu di masa depan tidak akan mengubah catatan transaksi historis yang sudah tersimpan.",
    highlights: [
      "Kelola produk, kategori, varian (misal Panas/Dingin), dan modifier tambahan.",
      "Harga modal bersifat opsional — produk tetap dapat dijual meski modal belum diisi.",
      "Lampirkan foto produk lokal yang ikut terbawa saat backup lintas perangkat.",
      "Perubahan harga master aman dan tidak merusak snapshot transaksi lama.",
    ],
    docSlug: "manajemen-produk",
  },
  {
    id: "inventori",
    title: "Inventori & Pelacakan Stok",
    shortTitle: "Inventori",
    summary:
      "Aktifkan pelacakan stok opsional per produk, pantau stok menipis, lakukan stok opname, dan telusuri seluruh riwayat pergerakan stok.",
    benefitHeadline: "Kendalikan stok bahan jadi tanpa merepotkan menu non-stok",
    description:
      "Tidak semua menu kuliner perlu dihitung stoknya. Di Catat Laris, pelacakan stok bisa diaktifkan hanya pada produk tertentu saja sehingga operasional tetap lincah.",
    highlights: [
      "Pelacakan stok opsional per produk dengan pengurangan otomatis saat transaksi.",
      "Aksi Tambah Stok, Kurangi Stok, dan Sesuaikan Stok (stok opname).",
      "Peringatan stok menipis dan stok habis langsung terlihat di Dashboard.",
      "Audit trail kronologis setiap pergerakan stok (penjualan, refund, penyesuaian).",
    ],
    docSlug: "inventori-stok",
  },
  {
    id: "refund",
    title: "Riwayat Transaksi, Pelunasan & Refund",
    shortTitle: "Refund & Pelunasan",
    summary:
      "Lacak setiap struk, catat pelunasan tagihan susulan tanpa menggandakan omzet, dan proses refund penuh atau parsial dengan opsi restock.",
    benefitHeadline: "Tangani perubahan pesanan dan piutang secara transparan",
    description:
      "Setiap transaksi tercatat lengkap dan dapat dicari berdasarkan nomor struk, nama pelanggan, periode, atau status bayar. Refund penuh maupun sebagian langsung menyesuaikan laporan keuangan tanpa menghapus jejak arsip.",
    highlights: [
      "Pencarian riwayat berdasarkan No. Struk, nama pelanggan, periode, dan status.",
      "Pembayaran lanjutan untuk melunasi transaksi Sebagian atau Belum Lunas.",
      "Refund penuh dan parsial per item dengan catatan alasan pengembalian.",
      "Opsi pengembalian stok otomatis ke inventori apabila barang masih layak jual.",
    ],
    docSlug: "refund",
  },
  {
    id: "backup",
    title: "Backup & Restore Lintas Platform",
    shortTitle: "Backup & Restore",
    summary:
      "Cadangkan database, foto produk, dan preferensi ke satu arsip .clbackup ber-SHA-256 dengan opsi enkripsi AES-256-GCM dan pemulihan lintas OS.",
    benefitHeadline: "Data usaha tetap aman dan mudah dipindahkan antar perangkat",
    description:
      "Cadangkan data secara manual atau aktifkan backup otomatis berkala. Arsip backup dapat dipulihkan lintas perangkat antara Windows, Android, dan iOS dengan verifikasi integritas otomatis sebelum menimpa data aktif.",
    highlights: [
      "Bundel lengkap database SQLite bersih, foto produk, dan preferensi non-sensitif.",
      "Verifikasi integritas SHA-256 dan opsi enkripsi kata sandi AES-256-GCM.",
      "Opsi backup otomatis berkala (harian, 3 hari, atau 7 hari) serta backup pengaman pra-restore.",
      "PIN keamanan tidak pernah dimasukkan ke dalam berkas backup.",
    ],
    docSlug: "backup-restore",
  },
];
