---
title: "Keamanan PIN & Kode Pemulihan"
description: "Cara mengaktifkan PIN 6 digit, mengatur kunci otomatis (auto-lock), dan menggunakan Kode Pemulihan 16 karakter secara offline."
category: "Keamanan"
order: 5
---

Catat Laris menyediakan fitur **Keamanan PIN 6 digit** agar laporan omzet, pengeluaran, dan pengaturan toko tidak mudah diakses orang lain saat perangkat berada di meja kasir.

## Cara Mengaktifkan PIN

1. Buka menu **Pengaturan** di kelompok **Kelola Usaha**.
2. Masuk ke bagian **Keamanan PIN**, lalu tekan **Aktifkan PIN**.
3. Masukkan **6 digit angka PIN** pilihan Anda dan konfirmasikan sekali lagi.
4. Setelah aktif, aplikasi akan menampilkan **Kode Pemulihan (16 karakter)** satu kali saja.
5. **Catat dan simpan Kode Pemulihan tersebut di tempat aman** di luar perangkat (misalnya buku catatan pemilik usaha).

## Kunci Otomatis (Auto-Lock)

Pada menu **Pengaturan**, Anda dapat menentukan jeda **Kunci Otomatis** (seperti 1 menit, 5 menit, 15 menit, atau Nonaktif). Apabila aplikasi dibiarkan tidak aktif atau berpindah ke latar belakang melewati batas waktu tersebut, layar kunci PIN akan muncul otomatis.

Ketika PIN aktif, tersedia pula tombol cepat **Kunci Aplikasi** pada bilah atas agar Anda bisa mengunci layar seketika saat meninggalkan meja kasir.

## Perlindungan dari Percobaan PIN Salah

Untuk mencegah penebakan PIN, Catat Laris menerapkan jeda penguncian progresif apabila terjadi kesalahan input PIN berulang kali (misalnya jeda 30 detik setelah 5 kali salah, 2 menit setelah 8 kali salah, dan 5 menit setelah 10 kali salah).

## Cara Kerja Penyimpanan PIN

- PIN **tidak pernah** disimpan sebagai teks biasa maupun dimasukkan ke dalam database SQLite.
- PIN diproses dengan **PBKDF2-HMAC-SHA256** menggunakan salt acak dan disimpan di penyimpanan aman sistem operasi (*Secure Storage*).
- PIN dan Kode Pemulihan **tidak pernah ikut terbawa** ke dalam file backup `.clbackup` maupun `.clbackup.enc`.

## Lupa PIN? Gunakan Kode Pemulihan

1. Pada layar kunci PIN, tekan **Gunakan Kode Pemulihan**.
2. Masukkan **16 karakter Kode Pemulihan** yang Anda simpan saat aktivasi PIN.
3. Buat PIN 6 digit baru. Seluruh data transaksi Anda tetap utuh dan tidak terhapus.
