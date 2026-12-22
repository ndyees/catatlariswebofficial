---
title: "Instalasi di iOS (IPA)"
description: "Penjelasan jujur mengenai kebutuhan Apple signing certificate, provisioning profile, dan cara memasang file IPA Catat Laris di iPhone atau iPad."
category: "Instalasi"
order: 4
---

Catat Laris untuk iOS memerlukan **iOS 15.0 atau lebih baru** (iPhone / iPad) dan didistribusikan melalui GitHub Releases dalam format berkas **`.ipa`**.

## Penting: Kebijakan Signing & Provisioning Apple

Berbeda dengan Android APK atau Windows EXE, sistem operasi iOS **tidak mengizinkan sembarang file `.ipa` dipasang langsung oleh semua pengguna iPhone**.

- Setiap berkas `.ipa` yang dipasang ke perangkat iOS wajib memiliki **signing certificate** dan **provisioning profile** yang valid sesuai aturan Apple.
- Berkas rilis iOS yang saat ini tersedia di GitHub Releases (`CatatLaris-1.0.0-ios.unsigned.ipa`) berstatus **unsigned IPA** (belum ditandatangani).
- Untuk distribusi bertipe **Ad Hoc**, aplikasi hanya dapat dipasang pada perangkat iPhone atau iPad yang **UDID-nya telah didaftarkan** pada provisioning profile terkait.

## Opsi Pemasangan Berkas IPA

Berdasarkan dokumentasi resmi repositori Catat Laris, pemasangan berkas `.ipa` dapat dilakukan melalui salah satu jalur berikut sesuai kebutuhan Anda:

### 1. Penandatanganan & Pemasangan Pribadi (Sideloading)
Pengguna yang ingin menguji atau memakai aplikasi secara pribadi dapat menandatangani berkas `.ipa` menggunakan:
- **Xcode** (di macOS, menggunakan Apple ID atau akun Apple Developer),
- **AltStore**, atau
- **Sideloadly**.

Perlu diketahui bahwa penandatanganan menggunakan akun Apple ID gratis memiliki batas masa berlaku sertifikat dari Apple (umumnya 7 hari sebelum perlu disegarkan ulang), sedangkan akun Apple Developer berbayar memiliki masa berlaku sertifikat hingga 1 tahun.

### 2. Distribusi Organisasi / Internal
Jika Anda mengelola perangkat internal menggunakan akun **Apple Developer**, Anda dapat menandatangani ulang (re-sign) berkas `.ipa` dengan sertifikat dan provisioning profile Ad Hoc yang memuat UDID perangkat sasaran.

> Halaman ini tidak menyediakan tautan App Store maupun TestFlight karena distribusi resmi Catat Laris saat ini dilakukan melalui GitHub Releases.
