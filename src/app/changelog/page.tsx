import type { Metadata } from "next";
import Link from "next/link";
import { Download, ExternalLink, History } from "lucide-react";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { PrimaryButton, SecondaryButton } from "@/components/shared/button";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { ChangelogTimeline } from "@/components/changelog/changelog-timeline";
import { getReleaseHistory } from "@/lib/github/releases";
import { getSiteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Changelog & Riwayat Rilis",
  description:
    "Lihat riwayat rilis aplikasi Catat Laris beserta catatan pembaruan, kompatibilitas platform, dan tautan langsung ke GitHub Releases.",
  alternates: {
    canonical: `${getSiteUrl()}/changelog`,
  },
};

export default async function ChangelogPage() {
  const history = await getReleaseHistory();

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Beranda", href: "/" }, { label: "Changelog" }]}
          className="mb-6"
        />

        <div className="flex flex-col justify-between gap-6 border-b border-[#E9DED1] pb-10 sm:flex-row sm:items-end">
          <SectionHeading
            as="h1"
            title="Riwayat Rilis Catat Laris"
            description="Seluruh catatan versi, tanggal publikasi, dan berkas unduhan diambil langsung dari GitHub Releases resmi Catat Laris."
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <PrimaryButton asChild size="sm">
              <Link href="/download">
                <Download aria-hidden="true" />
                <span>Download</span>
              </Link>
            </PrimaryButton>
            <SecondaryButton asChild size="sm">
              <a
                href={history.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink aria-hidden="true" />
                <span>GitHub Releases</span>
              </a>
            </SecondaryButton>
          </div>
        </div>

        <div className="mt-10">
          {history.status === "ok" && history.releases.length > 0 ? (
            <ChangelogTimeline releases={history.releases} />
          ) : history.status === "empty" ? (
            <EmptyState
              icon={<History className="size-5" aria-hidden="true" />}
              title="Belum ada rilis yang dipublikasikan"
              description="Repositori GitHub Catat Laris belum memiliki catatan rilis publik. Periksa kembali nanti atau kunjungi halaman repositori GitHub."
              action={
                <SecondaryButton asChild size="sm">
                  <a
                    href={history.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink aria-hidden="true" />
                    <span>Buka GitHub Releases</span>
                  </a>
                </SecondaryButton>
              }
            />
          ) : (
            <ErrorState
              title="Gagal memuat riwayat rilis dari GitHub"
              description={
                history.errorMessage ??
                "Terjadi kendala saat mengambil daftar rilis dari GitHub API."
              }
              action={
                <SecondaryButton asChild size="sm">
                  <a
                    href={history.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink aria-hidden="true" />
                    <span>Lihat di GitHub</span>
                  </a>
                </SecondaryButton>
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
