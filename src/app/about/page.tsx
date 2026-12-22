import type { Metadata } from "next";
import Link from "next/link";
import {
  Apple,
  Code2,
  Compass,
  Download,
  ExternalLink,
  HeartHandshake,
  Monitor,
  ShieldCheck,
  Smartphone,
  Store,
  WifiOff,
} from "lucide-react";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { PrimaryButton, SecondaryButton } from "@/components/shared/button";
import { CtaSection } from "@/components/shared/cta-section";
import { BRAND, GITHUB_CONFIG, PLATFORM_SPECS, getSiteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Tentang Catat Laris",
  description:
    "Kenali visi, filosofi produk offline-first, pengguna sasaran, dukungan platform, dan teknologi pengembangan di balik aplikasi kasir gratis Catat Laris.",
  alternates: {
    canonical: `${getSiteUrl()}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Beranda", href: "/" }, { label: "Tentang" }]}
          className="mb-6"
        />

        <div className="border-b border-[#E9DED1] pb-10">
          <SectionHeading
            as="h1"
            title="Tentang Catat Laris"
            description="Aplikasi kasir (Point of Sale) dan manajemen keuangan usaha gratis berkonsep offline-first yang dibangun untuk membantu UMKM kuliner Indonesia bertumbuh dengan pembukuan yang lebih rapi."
          />
        </div>

        {/* Apa itu & Mengapa dibuat */}
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm sm:p-7">
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl border border-[#E8D3B5] bg-[#FFF0D8] text-[#87451F]">
              <Store className="size-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-[#542A18]">
              Apa Itu Catat Laris?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#78695F]">
              {BRAND.longDescription} Mulai dari pencatatan pesanan di kasir,
              pengelolaan menu dan stok opsional, pencatatan pengeluaran harian,
              simulasi harga jual &amp; BEP, hingga rekap laporan PDF/Excel
              tersedia dalam satu tempat.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm sm:p-7">
            <div className="mb-4 flex size-10 items-center justify-center rounded-xl border border-[#E8D3B5] bg-[#FFF0D8] text-[#87451F]">
              <Compass className="size-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg font-bold text-[#542A18]">
              Mengapa Catat Laris Dibuat?
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#78695F]">
              Banyak pelaku UMKM kuliner masih mencampur catatan uang pribadi
              dan usaha, atau terbebani biaya langganan aplikasi kasir bulanan
              serta ketergantungan sinyal internet. Catat Laris hadir sebagai
              alternatif gratis yang tetap andal saat offline dan jujur dalam
              menghitung arus kas serta keuntungan.
            </p>
          </div>
        </section>

        {/* Misi & Target Pengguna */}
        <section className="mt-8 rounded-2xl border border-[#E9DED1] bg-[#FFF0D8]/45 p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-lg font-bold text-[#542A18]">Misi Kami</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#542A18]/85">
                Membantu pelaku UMKM kuliner di seluruh Indonesia memiliki
                pencatatan penjualan dan laporan keuntungan yang tertib, mudah
                dipahami, dan sepenuhnya berada di bawah kendali pemilik usaha —
                tanpa hambatan biaya langganan.
              </p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#542A18]">
                Untuk Siapa Aplikasi Ini?
              </h2>
              <ul className="mt-2 flex flex-col gap-2 text-sm text-[#542A18]/85">
                <li>• Warung makan, rumah makan, dan gerai kaki lima.</li>
                <li>• Kedai kopi, minuman kekinian, dan gerobak minuman.</li>
                <li>• Bakery, toko kue, camilan, dan katering rumahan.</li>
                <li>• Pelaku usaha kuliner yang membutuhkan kasir offline di Windows maupun ponsel.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Filosofi Produk */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-[#542A18]">Filosofi Produk</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-5 shadow-warm-sm">
              <WifiOff className="mb-3 size-5 text-[#87451F]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#542A18]">
                Offline-First
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#78695F]">
                Operasional harian tidak boleh terhenti hanya karena koneksi
                internet terganggu. Seluruh transaksi dan laporan hidup di
                database lokal perangkat Anda.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-5 shadow-warm-sm">
              <HeartHandshake className="mb-3 size-5 text-[#87451F]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#542A18]">
                Gratis &amp; Transparan
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#78695F]">
                Didistribusikan secara terbuka melalui GitHub Releases lengkap
                dengan checksum SHA-256 tanpa iklan maupun biaya tersembunyi.
              </p>
            </div>
            <div className="rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-5 shadow-warm-sm">
              <ShieldCheck className="mb-3 size-5 text-[#87451F]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#542A18]">
                Data Milik Pengguna
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#78695F]">
                Anda bebas mengekspor laporan PDF/Excel dan membuat cadangan
                terenkripsi AES-256-GCM kapan saja untuk dipindahkan antar
                perangkat.
              </p>
            </div>
          </div>
        </section>

        {/* Platform & Teknologi */}
        <section className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm">
            <h2 className="text-lg font-bold text-[#542A18]">
              Platform yang Didukung
            </h2>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-[#78695F]">
              <li className="flex items-start gap-3">
                <Monitor className="mt-0.5 size-4 shrink-0 text-[#87451F]" aria-hidden="true" />
                <span>
                  <strong className="text-[#542A18]">Windows (.exe):</strong>{" "}
                  {PLATFORM_SPECS.windows.minRequirement}.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Smartphone className="mt-0.5 size-4 shrink-0 text-[#87451F]" aria-hidden="true" />
                <span>
                  <strong className="text-[#542A18]">Android (.apk):</strong>{" "}
                  {PLATFORM_SPECS.android.minRequirement}.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Apple className="mt-0.5 size-4 shrink-0 text-[#87451F]" aria-hidden="true" />
                <span>
                  <strong className="text-[#542A18]">iOS (.ipa):</strong>{" "}
                  {PLATFORM_SPECS.ios.minRequirement}, dengan proses signing dan
                  provisioning sesuai ketentuan Apple.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm">
            <div className="mb-3 flex items-center gap-2 text-[#87451F]">
              <Code2 className="size-5" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#542A18]">
                Teknologi Pengembangan
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#78695F]">
              Aplikasi Catat Laris dibangun menggunakan{" "}
              <strong className="text-[#542A18]">Flutter</strong> dan{" "}
              <strong className="text-[#542A18]">Dart</strong> dengan pola{" "}
              <em>Feature-First Clean Architecture</em>, penyimpanan lokal{" "}
              <strong className="text-[#542A18]">SQLite (Drift)</strong>,{" "}
              <strong className="text-[#542A18]">Riverpod</strong>,{" "}
              <strong className="text-[#542A18]">GoRouter</strong>, serta
              kriptografi PBKDF2-HMAC-SHA256 dan AES-256-GCM untuk keamanan PIN
              dan arsip backup.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <PrimaryButton asChild size="sm">
                <Link href="/download">
                  <Download aria-hidden="true" />
                  <span>Unduh Aplikasi</span>
                </Link>
              </PrimaryButton>
              <SecondaryButton asChild size="sm">
                <a
                  href={GITHUB_CONFIG.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink aria-hidden="true" />
                  <span>Repositori GitHub</span>
                </a>
              </SecondaryButton>
            </div>
          </div>
        </section>
      </div>

      <CtaSection />
    </div>
  );
}
