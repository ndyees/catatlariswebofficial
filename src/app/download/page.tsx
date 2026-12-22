import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  History,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { VersionBadge } from "@/components/shared/version-badge";
import { ErrorState } from "@/components/shared/error-state";
import { SecondaryButton } from "@/components/shared/button";
import { DownloadCard } from "@/components/download/download-card";
import { getLatestDownloads } from "@/lib/github/releases";
import { getSiteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Download Catat Laris Gratis",
  description:
    "Unduh aplikasi kasir dan pembukuan Catat Laris versi terbaru secara gratis untuk Windows (.exe), Android (.apk), dan iOS (.ipa) langsung dari GitHub Releases resmi.",
  alternates: {
    canonical: `${getSiteUrl()}/download`,
  },
};

export default async function DownloadPage() {
  const downloads = await getLatestDownloads();

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Beranda", href: "/" }, { label: "Download" }]}
          className="mb-6"
        />

        <div className="flex flex-col justify-between gap-6 border-b border-[#E9DED1] pb-10 lg:flex-row lg:items-end">
          <SectionHeading
            as="h1"
            badge={
              downloads.latestVersion ? (
                <VersionBadge
                  version={downloads.latestVersion}
                  prefix="Rilis Terbaru"
                />
              ) : null
            }
            title="Pusat Unduhan Resmi Catat Laris"
            description="Pilih platform perangkat usaha Anda untuk mengunduh Catat Laris secara gratis. Seluruh berkas instalasi diambil langsung dari GitHub Releases resmi tanpa perantara."
          />

          <div className="flex flex-wrap items-center gap-3">
            <SecondaryButton asChild size="sm">
              <Link href="/changelog">
                <History aria-hidden="true" />
                <span>Riwayat Versi</span>
              </Link>
            </SecondaryButton>
            <SecondaryButton asChild size="sm">
              <a
                href={downloads.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink aria-hidden="true" />
                <span>Semua Rilis GitHub</span>
              </a>
            </SecondaryButton>
          </div>
        </div>

        {downloads.status !== "ok" ? (
          <div className="mt-8">
            <ErrorState
              title={
                downloads.status === "empty"
                  ? "Belum ada rilis publik yang ditemukan"
                  : "Informasi rilis dari GitHub sedang terkendala"
              }
              description={
                downloads.errorMessage ??
                "Belum ada rilis aplikasi yang dapat ditampilkan saat ini. Silakan periksa halaman GitHub Releases secara langsung."
              }
              action={
                <SecondaryButton asChild size="sm">
                  <a
                    href={downloads.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink aria-hidden="true" />
                    <span>Buka GitHub Releases</span>
                  </a>
                </SecondaryButton>
              }
            />
          </div>
        ) : null}

        <section aria-label="Pilihan unduhan per platform" className="mt-10">
          <div className="grid gap-6 lg:grid-cols-3">
            <DownloadCard data={downloads.platforms.windows} />
            <DownloadCard data={downloads.platforms.android} />
            <DownloadCard data={downloads.platforms.ios} />
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 text-center text-xs font-medium text-[#78695F]">
            <CheckCircle2 className="size-4 text-[#87451F]" aria-hidden="true" />
            <span>
              Unduhan resmi Catat Laris disediakan melalui{" "}
              <a
                href={downloads.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#542A18] underline underline-offset-4 hover:text-[#87451F]"
              >
                GitHub Releases
              </a>
              .
            </span>
          </p>
        </section>

        {/* Verifikasi Integritas SHA-256 */}
        <section
          aria-labelledby="verify-checksum-heading"
          className="mt-14 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex max-w-xl flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#87451F]">
                <ShieldCheck className="size-4" aria-hidden="true" />
                <span>Verifikasi Keaslian Berkas</span>
              </div>
              <h2
                id="verify-checksum-heading"
                className="text-xl font-bold text-[#542A18]"
              >
                Cara Memeriksa Checksum SHA-256
              </h2>
              <p className="text-sm leading-relaxed text-[#78695F]">
                Setelah mengunduh installer, Anda dapat mencocokkan nilai hash
                SHA-256 pada perangkat Anda dengan checksum yang tercantum di
                kartu unduhan di atas untuk memastikan berkas utuh dan tidak
                berubah.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 lg:max-w-lg">
              <div className="rounded-xl border border-[#E9DED1] bg-[#FFFCF7] p-4">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#542A18]">
                  <Terminal className="size-3.5 text-[#87451F]" aria-hidden="true" />
                  <span>Windows PowerShell</span>
                </div>
                <pre className="overflow-x-auto font-mono text-xs text-[#542A18]">
                  <code>
                    Get-FileHash .\CatatLaris-Setup-1.0.0-windows-x64.exe -Algorithm SHA256
                  </code>
                </pre>
              </div>
              <div className="rounded-xl border border-[#E9DED1] bg-[#FFFCF7] p-4">
                <div className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#542A18]">
                  <Terminal className="size-3.5 text-[#87451F]" aria-hidden="true" />
                  <span>macOS / Linux</span>
                </div>
                <pre className="overflow-x-auto font-mono text-xs text-[#542A18]">
                  <code>shasum -a 256 CatatLaris-1.0.0-ios.unsigned.ipa</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Tautan Panduan */}
        <section className="mt-10 grid gap-4 sm:grid-cols-3">
          <Link
            href="/docs/instalasi-windows"
            className="flex flex-col gap-1.5 rounded-2xl border border-[#E9DED1] bg-[#FFF0D8]/40 p-5 transition-colors hover:border-[#D9C4AA] hover:bg-[#FFF0D8]/70"
          >
            <span className="text-sm font-bold text-[#542A18]">
              Panduan Instalasi Windows
            </span>
            <span className="text-xs leading-relaxed text-[#78695F]">
              Langkah pemasangan installer .exe termasuk melewati notifikasi Windows SmartScreen.
            </span>
          </Link>
          <Link
            href="/docs/instalasi-android"
            className="flex flex-col gap-1.5 rounded-2xl border border-[#E9DED1] bg-[#FFF0D8]/40 p-5 transition-colors hover:border-[#D9C4AA] hover:bg-[#FFF0D8]/70"
          >
            <span className="text-sm font-bold text-[#542A18]">
              Panduan Instalasi Android
            </span>
            <span className="text-xs leading-relaxed text-[#78695F]">
              Cara memasang file .apk serta mengaktifkan izin instalasi aplikasi dari sumber perangkat.
            </span>
          </Link>
          <Link
            href="/docs/instalasi-ios"
            className="flex flex-col gap-1.5 rounded-2xl border border-[#E9DED1] bg-[#FFF0D8]/40 p-5 transition-colors hover:border-[#D9C4AA] hover:bg-[#FFF0D8]/70"
          >
            <span className="text-sm font-bold text-[#542A18]">
              Panduan Instalasi iOS (IPA)
            </span>
            <span className="text-xs leading-relaxed text-[#78695F]">
              Penjelasan jujur mengenai signing certificate, provisioning Ad Hoc, Xcode, AltStore, dan Sideloadly.
            </span>
          </Link>
        </section>
      </div>
    </div>
  );
}
