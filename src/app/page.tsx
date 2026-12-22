import type { Metadata } from "next";
import Link from "next/link";
import {
  Apple,
  ArrowRight,
  BarChart3,
  Calculator,
  Check,
  DatabaseBackup,
  Download,
  FileSpreadsheet,
  Laptop,
  LayoutDashboard,
  Monitor,
  Package,
  ShoppingCart,
  Smartphone,
  Sparkles,
  WifiOff,
  Zap,
} from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/shared/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { FeatureCard } from "@/components/shared/feature-card";
import { VersionBadge } from "@/components/shared/version-badge";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { CtaSection } from "@/components/shared/cta-section";
import { MotionReveal } from "@/components/shared/motion-reveal";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { ScreenshotGallery } from "@/components/shared/screenshot-gallery";
import { HeroDeviceShowcase } from "@/components/landing/hero-device-showcase";
import { FEATURED_FAQ_ITEMS } from "@/content/faq/faq-data";
import { BRAND, GITHUB_CONFIG, PLATFORM_SPECS, getSiteUrl } from "@/config/site";
import { getLatestDownloads } from "@/lib/github/releases";
import { formatBytes } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Catat Laris | Aplikasi Kasir & Pembukuan Gratis untuk UMKM Kuliner",
  description:
    "Semua kebutuhan kasir dan pencatatan keuangan UMKM kuliner dalam satu aplikasi gratis berkonsep offline-first untuk Windows, Android, dan iOS.",
  alternates: {
    canonical: getSiteUrl(),
  },
};

const VALUE_PROPOSITIONS = [
  {
    icon: WifiOff,
    title: "Tetap berjalan secara offline",
    description:
      "Transaksi kasir, laporan keuangan, dan stok tersimpan langsung di perangkat tanpa bergantung pada sinyal internet.",
  },
  {
    icon: Zap,
    title: "Pencatatan transaksi lebih praktis",
    description:
      "Pilih menu, atur varian atau diskon, terima pembayaran penuh maupun DP, lalu cetak atau bagikan struk PDF 80mm.",
  },
  {
    icon: BarChart3,
    title: "Keuangan usaha lebih terukur",
    description:
      "Omzet, kas diterima, sisa tagihan, pengeluaran, dan estimasi laba bersih tercatat otomatis dan siap diekspor ke PDF & Excel.",
  },
  {
    icon: Laptop,
    title: "Tersedia untuk Windows dan mobile",
    description:
      "Gunakan di laptop kasir Windows maupun ponsel Android dan iOS dengan dukungan cadangan data lintas perangkat.",
  },
];

const HOME_FEATURES = [
  {
    icon: ShoppingCart,
    title: "Kasir Digital",
    highlight: "POS Offline",
    description:
      "Catat pesanan Dine-in, Takeaway, atau Delivery dengan keranjang cepat, status Lunas/Sebagian/Belum Lunas, serta struk PDF 80mm.",
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    highlight: "Real-Time Lokal",
    description:
      "Pantau ringkasan omzet bersih, kas masuk, piutang, pengeluaran, grafik tren 7 hari, menu terlaris, dan mode privasi nominal.",
  },
  {
    icon: FileSpreadsheet,
    title: "Rekap Keuangan",
    highlight: "PDF & Excel",
    description:
      "Pembukuan sederhana UMKM yang memisahkan omzet vs kas masuk, menghitung HPP & laba bersih, lalu mengekspor ke PDF dan .xlsx.",
  },
  {
    icon: Calculator,
    title: "Kalkulator Laba",
    highlight: "Simulasi & BEP",
    description:
      "Hitung margin keuntungan, rekomendasi harga jual target, titik impas (BEP), dan simulasi perubahan biaya tanpa mengubah laporan asli.",
  },
  {
    icon: Package,
    title: "Manajemen Produk",
    highlight: "Varian & Modal",
    description:
      "Kelola daftar menu, kategori, foto produk, varian, modifier, dan harga modal opsional tanpa merusak catatan transaksi lama.",
  },
  {
    icon: BarChart3,
    title: "Inventori",
    highlight: "Stok Opsional",
    description:
      "Aktifkan pelacakan stok hanya untuk produk yang diperlukan, lakukan stok opname, dan lihat riwayat keluar-masuk stok.",
  },
  {
    icon: DatabaseBackup,
    title: "Backup & Restore",
    highlight: "AES-256 & SHA-256",
    description:
      "Cadangkan seluruh database dan foto produk ke satu berkas .clbackup lintas platform dengan verifikasi SHA-256 dan opsi enkripsi.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "1",
    title: "Download Catat Laris",
    description:
      "Unduh installer resmi gratis sesuai perangkat Anda (Windows, Android, atau iOS) dari Pusat Unduhan.",
  },
  {
    step: "2",
    title: "Install aplikasi",
    description:
      "Pasang aplikasi di laptop kasir atau ponsel Anda mengikuti panduan instalasi resmi tiap platform.",
  },
  {
    step: "3",
    title: "Atur profil toko",
    description:
      "Masukkan nama usaha Anda saat membuka aplikasi pertama kali, lalu lengkapi alamat dan catatan struk di Pengaturan.",
  },
  {
    step: "4",
    title: "Tambah produk",
    description:
      "Buat kategori menu, masukkan harga jual, harga modal opsional, varian, dan aktifkan pelacakan stok bila diperlukan.",
  },
  {
    step: "5",
    title: "Mulai catat transaksi",
    description:
      "Layani pembeli dari menu Kasir dan pantau omzet, arus kas, serta keuntungan usaha setiap hari.",
  },
];

export default async function HomePage() {
  const downloads = await getLatestDownloads();
  const siteUrl = getSiteUrl();

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: BRAND.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows, Android, iOS",
    softwareVersion: downloads.latestVersion ?? "1.0.0",
    description: BRAND.longDescription,
    url: siteUrl,
    downloadUrl: `${siteUrl}/download`,
    releaseNotes: `${siteUrl}/changelog`,
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "IDR",
    },
    sameAs: [GITHUB_CONFIG.repoUrl],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />

      {/* Section B: Hero */}
      <section className="relative overflow-hidden border-b border-[#E9DED1] bg-[#FFFCF7] pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-[#FFF0D8]/55 to-transparent"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <MotionReveal className="flex flex-col items-start gap-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                {downloads.latestVersion ? (
                  <VersionBadge
                    version={downloads.latestVersion}
                    prefix="Rilis"
                  />
                ) : null}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DED1] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#542A18]">
                  <Sparkles className="size-3 text-[#C77A36]" aria-hidden="true" />
                  <span>Gratis</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DED1] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#542A18]">
                  <WifiOff className="size-3 text-[#87451F]" aria-hidden="true" />
                  <span>Offline-First</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DED1] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#542A18]">
                  <Laptop className="size-3 text-[#87451F]" aria-hidden="true" />
                  <span>Multi-Platform</span>
                </span>
              </div>

              <h1 className="font-[family-name:var(--font-plus-jakarta-sans)] text-3xl font-extrabold tracking-tight text-[#542A18] sm:text-5xl lg:text-[3.125rem] leading-[1.1] text-balance">
                Urus Bisnis Lebih Mudah. Catat Laris Setiap Hari.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#78695F] sm:text-lg text-pretty">
                Semua kebutuhan kasir dan pencatatan keuangan UMKM kuliner dalam
                satu aplikasi. Kelola penjualan, pantau keuntungan, dan
                kendalikan usaha dengan lebih praktis.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <PrimaryButton asChild size="lg">
                  <Link href="/download">
                    <Download aria-hidden="true" />
                    <span>Download Gratis</span>
                  </Link>
                </PrimaryButton>
                <SecondaryButton asChild size="lg">
                  <Link href="/features">
                    <span>Jelajahi Fitur</span>
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </SecondaryButton>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-[#78695F]">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-[#87451F]" aria-hidden="true" />
                  Tanpa biaya langganan
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-[#87451F]" aria-hidden="true" />
                  Tanpa wajib daftar akun
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-[#87451F]" aria-hidden="true" />
                  Data tersimpan lokal di perangkat
                </span>
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1} className="lg:col-span-6">
              <HeroDeviceShowcase />
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Section C: Value Proposition */}
      <section className="border-b border-[#E9DED1] bg-[#FFFFFF] py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PROPOSITIONS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-[#E8D3B5] bg-[#FFF0D8] text-[#87451F]">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-base font-bold text-[#542A18]">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#78695F]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section D: Features */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              title="Fitur Lengkap untuk Operasional UMKM Kuliner"
              description="Dirancang dari kebutuhan harian warung, kedai kopi, bakery, hingga katering agar pencatatan rapi tanpa kerumitan software akuntansi rumit."
            />
            <SecondaryButton asChild size="sm" className="w-fit shrink-0">
              <Link href="/features">
                <span>Lihat Detail Fitur</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </SecondaryButton>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {HOME_FEATURES.map((feature, index) => (
              <ScrollReveal
                key={feature.title}
                delay={Math.min(index * 0.045, 0.25)}
                className="h-full"
              >
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  highlight={feature.highlight}
                  description={feature.description}
                  className="h-full"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section E: Product Preview */}
      <section className="border-y border-[#E9DED1] bg-[#FFF0D8]/35 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            title="Pratinjau Antarmuka Catat Laris"
            description="Coba jelajahi struktur modul utama Catat Laris — dari layar kasir yang ringkas hingga rekap keuangan dan kalkulator laba."
          />
          <div className="mx-auto mt-10 max-w-4xl">
            <ScreenshotGallery />
          </div>
        </div>
      </section>

      {/* Section F: How It Works */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Mulai dalam 5 Langkah Sederhana"
            description="Tidak perlu instalasi server atau registrasi rumit. Anda bisa mulai mencatat penjualan dalam beberapa menit."
          />

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {HOW_IT_WORKS_STEPS.map((item, index) => (
              <li key={item.step}>
                <ScrollReveal delay={index * 0.055} className="h-full">
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-5 shadow-warm-sm transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#D9C4AA] hover:shadow-warm-md">
                    <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#542A18] font-[family-name:var(--font-plus-jakarta-sans)] text-sm font-bold text-[#FFFCF7] tabular-nums">
                      {item.step}
                    </span>
                    <h3 className="text-base font-bold text-[#542A18]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#78695F]">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Section G: Platform Support */}
      <section className="border-y border-[#E9DED1] bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              title="Tersedia untuk Windows, Android, dan iOS"
              description="Pilih perangkat yang sudah ada di meja kasir Anda. Seluruh berkas rilis resmi diambil langsung dari GitHub Releases."
            />
            <PrimaryButton asChild size="md" className="w-fit shrink-0">
              <Link href="/download">
                <Download aria-hidden="true" />
                <span>Ke Pusat Unduhan</span>
              </Link>
            </PrimaryButton>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {(
              [
                {
                  id: "windows" as const,
                  icon: Monitor,
                  note: PLATFORM_SPECS.windows.minRequirement,
                },
                {
                  id: "android" as const,
                  icon: Smartphone,
                  note: PLATFORM_SPECS.android.minRequirement,
                },
                {
                  id: "ios" as const,
                  icon: Apple,
                  note: "iOS 15.0+ • Berkas IPA memerlukan proses signing/provisioning Apple",
                },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const release = downloads.platforms[item.id];
              const spec = PLATFORM_SPECS[item.id];
              return (
                <Link
                  key={item.id}
                  href={`/download#${item.id}`}
                  className="group flex flex-col justify-between gap-5 rounded-2xl border border-[#E9DED1] bg-[#FFFCF7] p-6 transition-[transform,border-color,background-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#C77A36] hover:bg-[#FFF0D8]/40 hover:shadow-warm-md active:scale-[0.99]"
                >
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-[#E8D3B5] bg-[#FFFFFF] text-[#542A18]">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-[#87451F]">
                        {spec.fileExtension}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#542A18]">
                      {spec.name}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#78695F]">
                      {item.note}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#E9DED1] pt-3 text-xs font-medium text-[#542A18]">
                    <span className="tabular-nums">
                      {release.available && release.primaryAsset
                        ? `${release.version ?? ""} • ${formatBytes(release.primaryAsset.size)}`
                        : "Lihat status di halaman Download"}
                    </span>
                    <ArrowRight
                      className="size-4 text-[#87451F] transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section H: FAQ Preview */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            title="Pertanyaan yang Sering Diajukan"
            description="Jawaban ringkas seputar penggunaan offline, keamanan data, dan pemasangan Catat Laris."
          />

          <div className="mt-10">
            <FaqAccordion items={FEATURED_FAQ_ITEMS} />
          </div>

          <div className="mt-8 flex justify-center">
            <SecondaryButton asChild>
              <Link href="/faq">
                <span>Lihat Semua Pertanyaan (FAQ)</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </SecondaryButton>
          </div>
        </div>
      </section>

      {/* Section I: Final CTA */}
      <CtaSection />
    </>
  );
}
