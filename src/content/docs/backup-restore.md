---
title: "Backup & Restore Data"
description: "Cara membuat cadangan .clbackup ber-SHA-256, mengaktifkan enkripsi AES-256-GCM, backup otomatis, dan memulihkan data lintas Windows, Android, dan iOS."
category: "Keamanan"
order: 12
---

Karena Catat Laris bekerja secara offline di perangkat Anda, membuat cadangan data (*backup*) secara berkala sangat dianjurkan agar catatan usaha tetap aman apabila perangkat rusak, hilang, atau diganti.

## Apa Saja yang Termasuk dalam File Backup?

Satu berkas arsip **`.clbackup`** (atau **`.clbackup.enc`** bila dienkripsi) memuat:
- Snapshot database SQLite lokal yang telah lolos pemeriksaan integritas,
- Seluruh foto produk,
- Preferensi non-sensitif aplikasi, serta
- Berkas `manifest.json` berisi checksum **SHA-256** untuk setiap berkas di dalam arsip.

> **Privasi Keamanan:** PIN 6 digit dan Kode Pemulihan **tidak pernah** dimasukkan ke dalam file backup.

## Membuat Backup Manual

1. Buka menu **Backup & Restore** pada kelompok **Kelola Usaha**.
2. *(Opsional)* Tentukan folder tujuan penyimpanan (di Windows Anda dapat memilih folder bebas; di Android/iOS disarankan menggunakan folder default aplikasi).
3. *(Opsional)* Aktifkan **Enkripsi AES-256** dan masukkan kata sandi minimal 6 karakter bila ingin melindungi file backup dengan password.
4. Tekan **Buat Backup Sekarang**. Aplikasi akan menulis arsip lalu memverifikasi ulang integritas SHA-256 sebelum menandainya berhasil.

## Backup Otomatis Berkala

Aktifkan opsi **Aktifkan Backup Otomatis** dan pilih interval pencadangan (*Setiap Hari*, *Setiap 3 Hari*, atau *Setiap 7 Hari*). Backup otomatis berjalan saat aplikasi aktif digunakan dan secara otomatis memangkas arsip lama agar penyimpanan tetap lega.

## Memulihkan Data (Restore Lintas Platform)

Arsip backup dari **Windows** dapat langsung dipulihkan ke **Android** atau **iOS**, begitu pula sebaliknya:

1. Salin file `.clbackup` atau `.clbackup.enc` ke perangkat tujuan.
2. Buka **Backup & Restore → Restore Backup**.
3. Aplikasi akan menyarankan membuat **Backup Pengaman** terlebih dahulu agar data saat ini tidak hilang.
4. Pilih berkas backup. Jika file terenkripsi, masukkan kata sandi yang Anda gunakan saat membuat backup.
5. Periksa ringkasan verifikasi manifest, lalu tekan **Ya, Pulihkan Data**.
