import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { CONTACT_CONFIG, GITHUB_CONFIG, getSiteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi Catat Laris mengenai penyimpanan data offline-first lokal di perangkat, keamanan PIN, arsip backup, dan penggunaan menu Masukan.",
  alternates: {
    canonical: `${getSiteUrl()}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  const ownerDisplay =
    CONTACT_CONFIG.legalOwner ?? CONTACT_CONFIG.legalOwnerPlaceholder;
  const emailDisplay =
    CONTACT_CONFIG.supportEmail ?? CONTACT_CONFIG.supportEmailPlaceholder;

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Beranda", href: "/" },
            { label: "Kebijakan Privasi" },
          ]}
          className="mb-6"
        />

        <div className="border-b border-[#E9DED1] pb-8">
          <SectionHeading
            as="h1"
            title="Kebijakan Privasi"
            description="Penjelasan transparan mengenai cara aplikasi Catat Laris dan situs resmi ini memperlakukan data usaha serta informasi Anda."
          />
          <p className="mt-4 text-xs text-[#78695F]">
            Pembaruan terakhir: 22 Desember 2026
          </p>
        </div>

        <article className="mt-8 flex flex-col gap-8 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 text-sm leading-relaxed text-[#4A3A31] shadow-warm-sm sm:p-10">
          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              1. Prinsip Penyimpanan Lokal (Offline-First)
            </h2>
            <p>
              Aplikasi <strong>Catat Laris</strong> dirancang dengan arsitektur{" "}
              <em>offline-first</em>. Seluruh data operasional usaha Anda —
              termasuk profil toko, katalog produk, foto produk, transaksi
              penjualan, pembayaran, refund, pengeluaran, stok inventori, dan
              simulasi kalkulator laba — disimpan secara lokal di database
              SQLite pada perangkat Anda sendiri.
            </p>
            <p>
              Catat Laris <strong>tidak</strong> mengharuskan pendaftaran akun
              dan <strong>tidak</strong> menyinkronkan catatan penjualan atau
              laporan keuangan usaha Anda ke server cloud pihak pengelola.
            </p>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              2. Keamanan PIN dan Cadangan Data (Backup)
            </h2>
            <ul className="flex list-disc flex-col gap-2 pl-5">
              <li>
                Apabila Anda mengaktifkan PIN 6 digit, PIN tidak disimpan dalam
                bentuk teks biasa. PIN diproses menggunakan PBKDF2-HMAC-SHA256
                dan disimpan di penyimpanan aman perangkat (<em>Secure Storage</em>).
              </li>
              <li>
                Berkas cadangan (<code>.clbackup</code> atau{" "}
                <code>.clbackup.enc</code> yang dienkripsi AES-256-GCM) dibuat
                dan disimpan di lokasi penyimpanan yang Anda pilih sendiri. PIN
                dan Kode Pemulihan tidak pernah dimasukkan ke dalam berkas
                backup.
              </li>
            </ul>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              3. Fitur Online Opsional: Menu Masukan
            </h2>
            <p>
              Satu-satunya fitur di dalam aplikasi yang menggunakan koneksi
              internet adalah menu <strong>Masukan</strong> (kritik, saran,
              keluhan, laporan bug, atau permintaan fitur). Informasi yang Anda
              tuliskan pada menu tersebut — termasuk judul, deskripsi, kategori,
              lampiran tangkapan layar opsional, serta metadata dasar versi
              aplikasi dan platform — hanya dikirim ketika Anda secara sadar
              menekan tombol kirim.
            </p>
            <p>
              Mohon untuk tidak menyertakan informasi rahasia seperti PIN, Kode
              Pemulihan, atau kata sandi backup saat mengirim masukan atau
              laporan bug.
            </p>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              4. Situs Resmi dan Distribusi GitHub Releases
            </h2>
            <p>
              Situs resmi ini bersifat publik dan tidak mewajibkan registrasi
              maupun login untuk membaca dokumentasi atau mengunduh aplikasi.
              Informasi versi dan berkas unduhan diambil dari{" "}
              <a
                href={GITHUB_CONFIG.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#87451F] underline underline-offset-4 hover:text-[#542A18]"
              >
                GitHub Releases
              </a>
              . Ketika Anda mengunduh berkas instalasi atau membuka tautan
              GitHub, kebijakan privasi layanan GitHub turut berlaku pada akses
              tersebut.
            </p>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              5. Pengelola &amp; Kontak Privasi
            </h2>
            <p>
              Jika Anda memiliki pertanyaan terkait kebijakan privasi ini,
              silakan hubungi pengelola melalui saluran resmi berikut:
            </p>
            <div className="rounded-xl border border-[#E9DED1] bg-[#FFFCF7] p-4 text-xs">
              <p>
                <strong className="text-[#542A18]">Pengelola / Pemilik:</strong>{" "}
                <span>{ownerDisplay}</span>
              </p>
              <p className="mt-1.5">
                <strong className="text-[#542A18]">Email Dukungan:</strong>{" "}
                <span>{emailDisplay}</span>
              </p>
              <p className="mt-1.5">
                <strong className="text-[#542A18]">Saluran Alternatif:</strong>{" "}
                <Link
                  href="/contact"
                  className="font-medium text-[#87451F] underline underline-offset-4 hover:text-[#542A18]"
                >
                  Halaman Kontak Catat Laris
                </Link>
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
