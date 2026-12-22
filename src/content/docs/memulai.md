---
title: "Memulai Catat Laris"
description: "Langkah awal mengatur profil toko, mengenal struktur navigasi aplikasi, dan memahami cara kerja offline-first di Catat Laris."
category: "Pengenalan"
order: 1
---

Selamat datang di panduan resmi **Catat Laris**. Aplikasi ini dirancang untuk membantu pelaku UMKM kuliner di Indonesia mencatat penjualan harian, memantau arus kas, dan menghitung keuntungan secara praktis tanpa bergantung pada koneksi internet.

## Persiapan Pertama Kali

1. Buka aplikasi **Catat Laris** setelah selesai dipasang di perangkat Anda.
2. Pada layar **Selamat Datang di Catat Laris**, masukkan **Nama Toko / Usaha** Anda (contoh: *Warung Kopi Nusantara*).
3. Tekan **Mulai Aplikasi** untuk langsung masuk ke halaman **Dashboard**.

> Seluruh data operasional Anda tersimpan secara lokal pada database SQLite di perangkat. Anda tidak perlu membuat akun atau login cloud untuk mulai menggunakan aplikasi.

## Mengenal Struktur Navigasi

Catat Laris membagi seluruh modul ke dalam dua kelompok utama agar mudah dijangkau:

### Menu Utama (5 Menu)
1. **Dashboard** — Ringkasan omzet bersih hari ini, jumlah transaksi, kas diterima, sisa tagihan, pengeluaran, estimasi laba bersih, grafik tren 7 hari, produk terlaris, dan peringatan stok.
2. **Kasir** — Pencatatan pesanan dan pembayaran pembeli serta cetak/bagikan struk PDF 80mm.
3. **Keuangan** — Rekap omzet, HPP, pengeluaran, estimasi laba bersih, pemasukan lain, serta ekspor PDF dan Excel (`.xlsx`).
4. **Kalkulator** — Simulasi laba, margin keuntungan, rekomendasi harga jual target, dan Break-Even Point (BEP).
5. **Masukan** — Pengiriman kritik, saran, keluhan, laporan bug, dan permintaan fitur (khusus menu ini memerlukan koneksi internet).

### Kelola Usaha (Modul Pendukung)
- **Produk & Kategori** — Katalog menu, harga jual, harga modal opsional, foto, varian, dan modifier.
- **Riwayat Transaksi** — Arsip penjualan, pelunasan tagihan susulan, dan proses refund penuh/parsial.
- **Pengeluaran** — Pencatatan biaya operasional harian berdasarkan kategori.
- **Inventori & Stok** — Pengelolaan stok produk opsional dan riwayat pergerakan stok.
- **Backup & Restore** — Pencadangan dan pemulihan data lintas platform (`.clbackup` / `.clbackup.enc`).
- **Pengaturan** — Profil toko, metode pembayaran, tampilan Terang/Gelap, dan keamanan PIN 6 digit.

## Navigasi Desktop vs Mobile

- **Di Windows / Desktop:** Seluruh menu tampil langsung pada sidebar sebelah kiri (dapat diciutkan agar area kasir lebih lega).
- **Di Android / iOS:** Lima Menu Utama tersedia di bilah navigasi bawah, sedangkan kelompok **Kelola Usaha** dapat diakses melalui tombol menu garis tiga di pojok kiri atas.
- **Mode Terang / Gelap:** Ketuk ikon bulan atau matahari di bagian atas aplikasi untuk mengganti tema tampilan.
