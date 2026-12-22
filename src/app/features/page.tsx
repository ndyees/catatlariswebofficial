import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  DatabaseBackup,
  Download,
  FileSpreadsheet,
  LayoutDashboard,
  Package,
  RotateCcw,
  ShoppingCart,
  Boxes,
} from "lucide-react";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { PrimaryButton, SecondaryButton } from "@/components/shared/button";
import { CtaSection } from "@/components/shared/cta-section";
import { ScreenshotGallery } from "@/components/shared/screenshot-gallery";
import { CORE_FEATURES } from "@/content/features/features-data";
import { getSiteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Fitur Catat Laris",
  description:
    "Pelajari fitur lengkap Catat Laris untuk UMKM kuliner: Kasir Digital, Dashboard, Manajemen Produk, Rekap Keuangan, Kalkulator Laba, Inventori, Refund, dan Backup & Restore.",
  alternates: {
    canonical: `${getSiteUrl()}/features`,
  },
};

const FEATURE_ICONS: Record<string, typeof ShoppingCart> = {
  kasir: ShoppingCart,
  dashboard: LayoutDashboard,
  keuangan: FileSpreadsheet,
  kalkulator: Calculator,
  produk: Package,
  inventori: Boxes,
  refund: RotateCcw,
  backup: DatabaseBackup,
};

export default function FeaturesPage() {
  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Beranda", href: "/" }, { label: "Fitur" }]}
          className="mb-6"
        />

        <div className="flex flex-col justify-between gap-6 border-b border-[#E9DED1] pb-10 lg:flex-row lg:items-end">
          <SectionHeading
            as="h1"
            title="Dirancang Khusus untuk Alur Kerja UMKM Kuliner"
            description="Setiap modul di Catat Laris berfokus pada manfaat nyata di lapangan: melayani pelanggan lebih cepat, mengetahui keuntungan bersih secara jujur, dan menjaga keamanan data usaha meski tanpa koneksi internet."
          />
          <div className="flex flex-wrap items-center gap-3">
            <PrimaryButton asChild>
              <Link href="/download">
                <Download aria-hidden="true" />
                <span>Download Gratis</span>
              </Link>
            </PrimaryButton>
            <SecondaryButton asChild>
              <Link href="/docs">
                <BookOpen aria-hidden="true" />
                <span>Dokumentasi</span>
              </Link>
            </SecondaryButton>
          </div>
        </div>

        {/* Navigasi cepat antar modul */}
        <nav
          aria-label="Daftar modul fitur"
          className="mt-8 flex flex-wrap gap-2"
        >
          {CORE_FEATURES.map((feature) => (
            <a
              key={feature.id}
              href={`#${feature.id}`}
              className="rounded-full border border-[#E9DED1] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#542A18] transition-colors hover:border-[#C77A36] hover:bg-[#FFF0D8]/60"
            >
              {feature.shortTitle}
            </a>
          ))}
        </nav>

        {/* Pratinjau Visual */}
        <section className="mt-10">
          <ScreenshotGallery />
        </section>

        {/* Daftar Fitur Berbasis Manfaat Pengguna */}
        <section aria-label="Penjelasan lengkap fitur" className="mt-16 flex flex-col gap-6">
          {CORE_FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.id] ?? ShoppingCart;
            return (
              <article
                key={feature.id}
                id={feature.id}
                className="scroll-mt-24 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm sm:p-8"
              >
                <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                  <div className="flex flex-col gap-4 lg:col-span-6">
                    <div className="flex items-center gap-3">
                      <div className="flex size-11 items-center justify-center rounded-xl border border-[#E8D3B5] bg-[#FFF0D8] text-[#87451F]">
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <h2 className="text-xl font-bold text-[#542A18] sm:text-2xl">
                        {feature.title}
                      </h2>
                    </div>

                    <p className="text-base font-semibold text-[#87451F]">
                      {feature.benefitHeadline}
                    </p>
                    <p className="text-sm leading-relaxed text-[#78695F] sm:text-[0.95rem]">
                      {feature.description}
                    </p>

                    <div className="pt-1">
                      <Link
                        href={`/docs/${feature.docSlug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#87451F] transition-colors hover:text-[#542A18]"
                      >
                        <span>Baca panduan penggunaan</span>
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E9DED1] bg-[#FFFCF7] p-5 lg:col-span-6">
                    <h3 className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#78695F]">
                      Manfaat Utama
                    </h3>
                    <ul className="flex flex-col gap-3">
                      {feature.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#542A18]"
                        >
                          <CheckCircle2
                            className="mt-0.5 size-4 shrink-0 text-[#C77A36]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </div>

      <CtaSection />
    </div>
  );
}
