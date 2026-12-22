---
title: "Troubleshooting"
description: "Solusi langkah demi langkah untuk kendala umum saat instalasi, lupa PIN, pemulihan backup, dan pengiriman masukan."
category: "Bantuan"
order: 13
---

Halaman ini merangkum solusi atas kendala yang paling sering ditemui saat memasang atau menggunakan Catat Laris.

## Peringatan Windows SmartScreen Saat Instalasi

- **Gejala:** Muncul layar biru *Windows protected your PC* ketika menjalankan file `.exe`.
- **Solusi:** Pastikan file diunduh langsung dari [halaman Download resmi](/download) dan cocokkan nilai SHA-256 checksum-nya. Klik **More info**, lalu pilih **Run anyway** untuk melanjutkan pemasangan.

## Android Menolak Pemasangan File APK

- **Gejala:** Android menampilkan pesan keamanan atau tombol Install tidak aktif.
- **Solusi:**
  1. Aktifkan izin **Install unknown apps** untuk browser atau File Manager yang Anda gunakan.
  2. Pastikan Anda mengunduh varian arsitektur yang sesuai (umumnya `arm64.apk` untuk perangkat Android modern; gunakan `arm32.apk` hanya jika perangkat Anda 32-bit lama).
  3. Periksa sisa ruang penyimpanan perangkat.

## File IPA iOS Tidak Bisa Dipasang Langsung

- **Gejala:** File `.ipa` yang diunduh di Safari iPhone tidak dapat langsung dipasang.
- **Solusi:** iOS mewajibkan signing certificate dan provisioning profile Apple. Lihat [Panduan Instalasi iOS](/docs/instalasi-ios) untuk langkah penandatanganan menggunakan Xcode, AltStore, atau Sideloadly.

## Lupa PIN Aplikasi

- **Solusi:** Pada layar kunci PIN, ketuk **Gunakan Kode Pemulihan**, masukkan 16 karakter Kode Pemulihan yang Anda catat saat mengaktifkan PIN, lalu buat PIN 6 digit baru. Data transaksi Anda tetap aman.

## Gagal Memulihkan (Restore) File Backup

- **Periksa ekstensi file:** Pastikan berkas berakhiran `.clbackup` atau `.clbackup.enc`.
- **Periksa keutuhan file:** Jika proses salin/transfer terputus, checksum SHA-256 tidak akan cocok dan Catat Laris akan menolak pemulihan demi melindungi data aktif Anda. Salin ulang file backup dari perangkat asal.
- **Periksa kata sandi:** Untuk berkas `.clbackup.enc`, pastikan huruf besar/kecil kata sandi enkripsi sesuai.

## Menu Masukan Tidak Bisa Mengirim Laporan

- Menu **Masukan** adalah satu-satunya modul yang memerlukan koneksi internet. Jika perangkat sedang offline, Anda tetap dapat menyimpan tulisan sebagai draf lokal dan mengirimnya kembali ketika internet tersedia.
- Jika masih mengalami kendala teknis atau menemukan bug, silakan laporkan melalui halaman [Kontak](/contact) atau GitHub Issues resmi Catat Laris.
