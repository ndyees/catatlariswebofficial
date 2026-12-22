import type { FaqCategory, FaqItem } from "@/types/content";

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "umum",
    label: "Umum",
    description: "Informasi dasar mengenai Catat Laris, harga, dan cara kerja offline-first.",
  },
  {
    id: "unduhan",
    label: "Unduhan",
    description: "Sumber file resmi, versi terbaru, dan verifikasi checksum SHA-256.",
  },
  {
    id: "instalasi",
    label: "Instalasi",
    description: "Pemasangan di Windows, Android, serta ketentuan signing untuk IPA iOS.",
  },
  {
    id: "fitur",
    label: "Fitur",
    description: "Kasir, rekap keuangan, kalkulator laba, stok opsional, dan refund.",
  },
  {
    id: "pembayaran",
    label: "Pembayaran",
    description: "Status lunas, sebagian, belum lunas, pelunasan susulan, dan metode bayar.",
  },
  {
    id: "keamanan",
    label: "Keamanan",
    description: "Kunci PIN 6 digit, auto-lock, kode pemulihan offline, dan penyimpanan lokal.",
  },
  {
    id: "backup",
    label: "Backup & Data",
    description: "Cadangan arsip .clbackup, enkripsi AES-256-GCM, dan pindah perangkat.",
  },
  {
    id: "troubleshooting",
    label: "Troubleshooting",
    description: "Solusi kendala umum saat instalasi, pemulihan data, atau lupa PIN.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "gratis-selamanya",
    category: "umum",
    featured: true,
    question: "Apakah Catat Laris benar-benar gratis?",
    answer:
      "Ya. Catat Laris disediakan secara gratis tanpa biaya langganan bulanan, tanpa batas jumlah transaksi, dan tanpa keharusan membuat akun untuk mulai menggunakan aplikasi.",
  },
  {
    id: "offline-tanpa-internet",
    category: "umum",
    featured: true,
    question: "Apakah aplikasi tetap bisa dipakai saat tidak ada koneksi internet?",
    answer:
      "Bisa. Catat Laris dirancang dengan arsitektur offline-first menggunakan database SQLite lokal di perangkat Anda. Seluruh fitur operasional — Kasir, Dashboard, Produk, Keuangan, Pengeluaran, Inventori, Kalkulator Laba, PIN, serta Backup & Restore — berjalan penuh tanpa internet. Koneksi internet hanya dibutuhkan jika Anda ingin mengirim kritik/saran melalui menu Masukan.",
  },
  {
    id: "jenis-usaha-cocok",
    category: "umum",
    question: "Usaha apa saja yang cocok menggunakan Catat Laris?",
    answer:
      "Catat Laris dirancang khusus untuk pelaku UMKM kuliner di Indonesia, seperti warung makan, kedai kopi, minuman kekinian, bakery, katering rumahan, dan gerai makanan/minuman lainnya.",
  },
  {
    id: "sumber-unduhan-resmi",
    category: "unduhan",
    featured: true,
    question: "Di mana saya dapat mengunduh file Catat Laris yang resmi?",
    answer:
      "Seluruh berkas instalasi resmi Catat Laris didistribusikan melalui GitHub Releases dan ditautkan langsung di halaman Download situs ini. Anda juga dapat memverifikasi keaslian berkas menggunakan checksum SHA-256 yang tertera di setiap kartu platform.",
  },
  {
    id: "pilih-apk-android",
    category: "unduhan",
    question: "File APK Android mana yang sebaiknya saya unduh?",
    answer:
      "Untuk hampir semua ponsel Android modern (keluaran beberapa tahun terakhir), pilih varian ARM64 (arm64.apk) yang tersedia sebagai unduhan utama. Gunakan varian ARM32 hanya apabila perangkat Android Anda menggunakan prosesor 32-bit lama.",
  },
  {
    id: "windows-smartscreen",
    category: "instalasi",
    question: "Mengapa muncul peringatan Windows SmartScreen saat memasang file .exe?",
    answer:
      "Peringatan Windows protected your PC dapat muncul pada installer yang belum menggunakan sertifikat code-signing berbayar. Pastikan Anda mengunduh langsung dari GitHub Releases resmi Catat Laris dan memverifikasi SHA-256, lalu klik More info dan pilih Run anyway untuk melanjutkan pemasangan.",
  },
  {
    id: "android-sumber-tidak-dikenal",
    category: "instalasi",
    question: "Bagaimana cara memasang APK di luar Google Play Store?",
    answer:
      "Setelah mengunduh file .apk, buka berkas melalui File Manager atau notifikasi unduhan di Android. Jika sistem meminta izin Install unknown apps (Sumber tidak dikenal), aktifkan izin tersebut untuk browser atau File Manager Anda, lalu ketuk Install.",
  },
  {
    id: "ios-ipa-tidak-bisa-langsung-install",
    category: "instalasi",
    featured: true,
    question: "Apakah file IPA iOS bisa langsung dipasang di semua iPhone?",
    answer:
      "Tidak secara otomatis. Apple mewajibkan aplikasi iOS memiliki tanda tangan digital (signing certificate) dan provisioning profile yang sah. Berkas rilis IPA saat ini bersifat unsigned sehingga perlu ditandatangani terlebih dahulu menggunakan Xcode, AltStore, atau Sideloadly. Untuk distribusi Ad Hoc, hanya perangkat iPhone/iPad yang terdaftar pada profil provisioning yang dapat memasangnya.",
  },
  {
    id: "harga-modal-opsional",
    category: "fitur",
    question: "Apakah saya wajib mengisi harga modal untuk setiap produk?",
    answer:
      "Tidak wajib. Harga modal bersifat opsional sehingga Anda tetap bisa berjualan di Kasir meski belum menghitung HPP. Pada laporan Keuangan, produk tanpa harga modal tidak dianggap bermodal nol secara keliru — aplikasi menampilkan indikator kelengkapan data modal secara transparan.",
  },
  {
    id: "cara-kerja-refund",
    category: "fitur",
    question: "Apakah Catat Laris mendukung refund sebagian maupun refund penuh?",
    answer:
      "Ya. Melalui menu Riwayat Transaksi, Anda dapat memproses refund penuh maupun parsial untuk item tertentu, menentukan nominal pengembalian dana, serta memilih apakah stok barang dikembalikan ke inventori. Transaksi asli tetap tersimpan sebagai arsip dan laporan omzet otomatis menyesuaikan.",
  },
  {
    id: "ekspor-laporan",
    category: "fitur",
    question: "Format apa saja yang didukung untuk ekspor laporan dan struk?",
    answer:
      "Struk transaksi di Kasir dapat dicetak atau dibagikan sebagai PDF ukuran 80mm secara offline. Sementara itu, laporan di menu Keuangan dapat diekspor langsung ke format PDF (siap cetak/kirim) maupun Excel (.xlsx) berisi ringkasan, pengeluaran, dan riwayat keuangan.",
  },
  {
    id: "pembayaran-sebagian-kasbon",
    category: "pembayaran",
    question: "Bagaimana pencatatan transaksi DP (bayar sebagian) atau belum lunas?",
    answer:
      "Saat checkout di Kasir, Anda dapat memilih status Lunas, Sebagian, atau Belum Lunas. Transaksi yang belum lunas akan tercatat sebagai sisa tagihan (piutang). Ketika pelanggan melunasi di lain hari, catat lewat tombol Pembayaran Lanjutan di Riwayat Transaksi — kas masuk akan bertambah tanpa menggandakan angka omzet penjualan.",
  },
  {
    id: "metode-pembayaran-kustom",
    category: "pembayaran",
    question: "Bisakah saya menambahkan metode pembayaran sendiri selain Tunai?",
    answer:
      "Bisa. Secara bawaan tersedia Tunai, Transfer Bank, dan QRIS. Anda dapat menambah atau menonaktifkan metode pembayaran lain (seperti GoPay, OVO, Dana, atau rekening bank tertentu) di menu Pengaturan.",
  },
  {
    id: "keamanan-pin-data",
    category: "keamanan",
    question: "Bagaimana keamanan PIN dan privasi data usaha saya dijaga?",
    answer:
      "Data usaha tersimpan sepenuhnya di perangkat Anda. Jika Anda mengaktifkan PIN 6 digit, PIN tidak pernah disimpan dalam bentuk teks biasa melainkan diproses dengan PBKDF2-HMAC-SHA256 di penyimpanan aman perangkat (Secure Storage), dilengkapi kunci otomatis (auto-lock) dan proteksi jeda bila salah memasukkan PIN berulang kali.",
  },
  {
    id: "backup-pindah-perangkat",
    category: "backup",
    featured: true,
    question: "Bagaimana cara memindahkan data dari laptop Windows ke HP Android (atau sebaliknya)?",
    answer:
      "Buka menu Backup & Restore di perangkat lama, lalu tekan Buat Backup Sekarang untuk menghasilkan berkas arsip .clbackup (atau .clbackup.enc jika mengaktifkan enkripsi AES-256-GCM). Salin berkas tersebut ke perangkat baru, lalu buka Backup & Restore dan pilih Restore Backup. Seluruh data toko, produk, foto, dan transaksi akan dipulihkan lintas platform.",
  },
  {
    id: "data-hilang-saat-update",
    category: "backup",
    question: "Apakah data transaksi hilang saat saya memperbarui aplikasi ke versi baru?",
    answer:
      "Database lokal tersimpan di folder data aplikasi sehingga tidak ikut terhapus pada pembaruan normal. Namun, kami sangat menyarankan membuat Backup Manual terlebih dahulu sebelum melakukan pembaruan versi besar atau mengganti perangkat.",
  },
  {
    id: "lupa-pin-offline",
    category: "troubleshooting",
    question: "Bagaimana jika saya lupa PIN aplikasi?",
    answer:
      "Pada layar kunci PIN, pilih opsi Gunakan Kode Pemulihan lalu masukkan 16 karakter Kode Pemulihan yang ditampilkan saat Anda pertama kali mengaktifkan PIN. Setelah terverifikasi, Anda dapat membuat PIN baru secara offline tanpa kehilangan data transaksi.",
  },
  {
    id: "gagal-restore-backup",
    category: "troubleshooting",
    question: "Mengapa proses Restore Backup gagal atau ditolak?",
    answer:
      "Pastikan file backup berakhiran .clbackup atau .clbackup.enc dalam kondisi utuh (tidak terpotong saat disalin). Jika file terenkripsi, periksa kembali kata sandi enkripsi yang Anda buat saat mencadangkan. Catat Laris selalu memverifikasi checksum SHA-256 dan integritas database sebelum mengganti data aktif.",
  },
];

export const FEATURED_FAQ_ITEMS = FAQ_ITEMS.filter((item) => item.featured);
