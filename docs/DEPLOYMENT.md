# Deployment Guide — Catat Laris Official Website

Situs resmi Catat Laris dirancang untuk langsung berjalan optimal di **Vercel** dan siap dipindahkan ke domain kustom kapan saja tanpa perubahan kode.

## Prasyarat

- Node.js 20+ (teruji di Node.js `v24.14.0`).
- Akun Vercel yang terhubung dengan repositori Git situs ini.

## Environment Variables di Vercel

Atur variabel berikut di **Project Settings → Environment Variables**:

| Variabel | Wajib | Deskripsi |
| :--- | :--- | :--- |
| `GITHUB_OWNER` | Ya | Pemilik repositori GitHub rilis aplikasi (default: `ndyees`) |
| `GITHUB_REPO` | Ya | Nama repositori GitHub rilis aplikasi (default: `catatlaris`) |
| `GITHUB_TOKEN` | Opsional | Personal Access Token read-only untuk meningkatkan kuota GitHub API di server |
| `GITHUB_REVALIDATE_SECONDS` | Opsional | Lama cache ISR data rilis dalam detik (default: `300`) |
| `NEXT_PUBLIC_SITE_URL` | Opsional | Domain kustom produksi (contoh: `https://catatlaris.id`). Bila kosong, otomatis memakai URL deployment Vercel. |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Opsional | Email dukungan resmi untuk halaman `/contact`, `/privacy-policy`, dan `/terms` |
| `NEXT_PUBLIC_LEGAL_OWNER` | Opsional | Nama pemilik/pengelola resmi pada halaman legal |

## Langkah Deploy ke Vercel

1. Push proyek `CatatLarisWeb` ke repositori Git (GitHub/GitLab/Bitbucket).
2. Import proyek di dashboard Vercel dengan preset framework **Next.js**.
3. Isi Environment Variables di atas.
4. Klik **Deploy**.

## Mengaktifkan Domain Kustom di Kemudian Hari

1. Tambahkan domain di **Vercel → Settings → Domains** dan arahkan DNS sesuai petunjuk Vercel.
2. Atur `NEXT_PUBLIC_SITE_URL=https://domain-anda.id` pada Environment Variables produksi.
3. Trigger redeploy agar canonical URL, Open Graph, `sitemap.xml`, dan `robots.txt` otomatis menggunakan domain baru.
