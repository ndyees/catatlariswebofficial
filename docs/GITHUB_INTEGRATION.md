# GitHub Releases Integration — Catat Laris Official Website

GitHub Releases digunakan sebagai **single source of truth** untuk seluruh informasi versi, ukuran berkas, tanggal publikasi, checksum SHA-256, catatan rilis, dan tautan unduhan resmi.

## Repositori Target

- **Default:** `ndyees/catatlaris` (`https://github.com/ndyees/catatlaris`)
- Dapat dikonfigurasi melalui environment variable server-side:
  - `GITHUB_OWNER`
  - `GITHUB_REPO`
  - `GITHUB_TOKEN` *(opsional, hanya server-side untuk memperbesar rate limit)*
  - `GITHUB_REVALIDATE_SECONDS` *(opsional, default `300` detik)*

## Dukungan Pola Rilis Fleksibel

Audit rilis aktual pada `ndyees/catatlaris` menunjukkan bahwa rilis dapat dipublikasikan secara **terpisah per platform** (misalnya `win.v1.0.0`, `and.v1.0.0`, `ios.v1.0.0`) maupun secara **gabungan** dalam satu tag (misalnya `v1.1.0`).

Oleh karena itu, `src/lib/github/releases.ts` mengambil daftar rilis terbaru dari `GET /repos/{owner}/{repo}/releases`, menyaring `draft`, mengurutkan berdasarkan tanggal publikasi terbaru, lalu menyelesaikan rilis stabil terbaru **untuk masing-masing platform** (`windows`, `android`, `ios`).

## Aturan Pemetaan Aset (`src/lib/github/asset-mapper.ts`)

Jika suatu rilis mengandung beberapa file dengan ekstensi sama, sistem **tidak** sekadar mengambil file pertama, melainkan memakai urutan prioritas eksplisit:

- **Windows (`.exe`):** Memprioritaskan `setup.*windows.*x64.exe` → `windows.*x64.exe` → `setup.*x64.exe` → `x64.exe` → `setup.*.exe`, dan mengecualikan `debug` / `unins`.
- **Android (`.apk`):** Memprioritaskan `arm64` (disarankan untuk HP modern) → `android.apk` / `universal.apk` → `arm32`, dan mengecualikan `debug`. Varian tambahan tetap ditampilkan sebagai tautan alternatif.
- **iOS (`.ipa`):** Memprioritaskan `.ipa` bertanda tangan apabila tersedia, lalu `.unsigned.ipa` (menandai `isUnsigned: true` agar UI menampilkan peringatan signing/provisioning Apple).

## Ekstraksi SHA-256 Checksum

1. Prioritas pertama: membaca field `digest` resmi dari respons aset GitHub (`sha256:<64-hex>`).
2. Prioritas kedua: mengekstrak hash SHA-256 dari `release.body` apabila dicocokkan dengan nama berkas.
3. Jika tidak tersedia dari GitHub, UI tidak pernah mengarang nilai hash.

## Penanganan Error & Fallback

- **Validasi konfigurasi:** `GITHUB_OWNER` dan `GITHUB_REPO` divalidasi dengan `zod`.
- **Rate limit (`403`/`429`) & API error / timeout (8 detik):** Mengembalikan status terstruktur (`rate_limited`, `api_error`, `empty`, `config_error`) sehingga `/download` dan `/changelog` menampilkan pesan ramah beserta tombol cadangan ke GitHub Releases.
