---
title: "Instalasi di Windows"
description: "Panduan mengunduh, memverifikasi, memasang, dan menghapus Catat Laris pada komputer atau laptop Windows 64-bit."
category: "Instalasi"
order: 2
---

Catat Laris tersedia untuk perangkat **Windows 10 dan Windows 11 (64-bit / x64)** dalam bentuk berkas installer `.exe` resmi yang didistribusikan melalui GitHub Releases.

## Kebutuhan Sistem Minimum

- Sistem operasi: Windows 10 atau Windows 11 (arsitektur 64-bit / x64).
- Ruang penyimpanan kosong yang memadai untuk aplikasi, database lokal, foto produk, serta cadangan data.

## Langkah Instalasi

1. Buka halaman [Download](/download#windows) dan unduh berkas installer `.exe` terbaru (contoh: `CatatLaris-Setup-1.0.0-windows-x64.exe`).
2. *(Disarankan)* Verifikasi integritas berkas menggunakan SHA-256 checksum melalui PowerShell:
   ```powershell
   Get-FileHash .\CatatLaris-Setup-1.0.0-windows-x64.exe -Algorithm SHA256
   ```
   Cocokkan hasilnya dengan checksum SHA-256 yang tercantum pada halaman Download.
3. Klik dua kali file installer tersebut untuk memulai pemasangan.
4. Jika muncul jendela peringatan **Windows protected your PC (Windows SmartScreen)**, klik **More info**, lalu klik **Run anyway**.
5. Ikuti petunjuk pada wizard instalasi hingga selesai (tersedia opsi pembuatan pintasan di Desktop).
6. Buka **Catat Laris** dari Start Menu atau ikon di Desktop.

## Cara Menghapus Aplikasi (Uninstall)

Jika sewaktu-waktu Anda ingin menghapus Catat Laris dari Windows:

1. Buat cadangan data terlebih dahulu melalui menu **Backup & Restore** bila data masih diperlukan.
2. Buka **Settings → Apps → Installed apps**.
3. Cari **Catat Laris**, lalu pilih **Uninstall** dan ikuti proses hingga selesai.
