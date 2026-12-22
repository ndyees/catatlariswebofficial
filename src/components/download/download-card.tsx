import Link from "next/link";
import {
  Apple,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  FileArchive,
  HardDrive,
  Info,
  Monitor,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/shared/button";
import { VersionBadge } from "@/components/shared/version-badge";
import { ChecksumCopy } from "@/components/download/checksum-copy";
import { PLATFORM_SPECS } from "@/config/site";
import { formatBytes, formatDateID } from "@/lib/utils";
import type { PlatformId, PlatformReleaseDownload } from "@/types/release";

interface DownloadCardProps {
  data: PlatformReleaseDownload;
}

const PLATFORM_ICON: Record<PlatformId, typeof Monitor> = {
  windows: Monitor,
  android: Smartphone,
  ios: Apple,
};

export function DownloadCard({ data }: DownloadCardProps) {
  const spec = PLATFORM_SPECS[data.platform];
  const Icon = PLATFORM_ICON[data.platform];
  const asset = data.primaryAsset;

  return (
    <article
      id={data.platform}
      className="flex scroll-mt-24 flex-col justify-between rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#D9C4AA] hover:shadow-warm-md"
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center rounded-xl border border-[#E8D3B5] bg-[#FFF0D8] text-[#542A18]">
              <Icon className="size-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#542A18]">
                Catat Laris untuk {spec.name}
              </h2>
              <p className="text-xs font-medium text-[#78695F]">
                {spec.packageLabel}
              </p>
            </div>
          </div>
          {data.available && data.version ? (
            <VersionBadge version={data.version} prefix="" />
          ) : (
            <span className="rounded-full border border-[#E9DED1] bg-[#F7EFE4] px-2.5 py-1 text-xs font-medium text-[#78695F]">
              Belum tersedia
            </span>
          )}
        </div>

        {data.available && asset ? (
          <dl className="flex flex-col gap-3 border-y border-[#E9DED1] py-4 text-sm">
            <div className="flex items-center justify-between gap-3">
              <dt className="inline-flex items-center gap-1.5 text-[#78695F]">
                <FileArchive className="size-3.5 text-[#87451F]" aria-hidden="true" />
                <span>Nama berkas</span>
              </dt>
              <dd className="max-w-[60%] truncate font-mono text-xs font-medium text-[#542A18]" title={asset.name}>
                {asset.name}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="inline-flex items-center gap-1.5 text-[#78695F]">
                <HardDrive className="size-3.5 text-[#87451F]" aria-hidden="true" />
                <span>Ukuran</span>
              </dt>
              <dd className="font-medium text-[#542A18] tabular-nums">
                {formatBytes(asset.size)}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="inline-flex items-center gap-1.5 text-[#78695F]">
                <Calendar className="size-3.5 text-[#87451F]" aria-hidden="true" />
                <span>Tanggal rilis</span>
              </dt>
              <dd className="font-medium text-[#542A18] tabular-nums">
                {formatDateID(data.publishedAt)}
              </dd>
            </div>

            <div className="flex flex-col gap-1.5 pt-1">
              <dt className="inline-flex items-center gap-1.5 text-xs font-medium text-[#78695F]">
                <ShieldCheck className="size-3.5 text-[#87451F]" aria-hidden="true" />
                <span>SHA-256 Checksum</span>
              </dt>
              <dd>
                <ChecksumCopy sha256={asset.sha256} />
              </dd>
            </div>
          </dl>
        ) : (
          <div className="rounded-xl border border-dashed border-[#E8D3B5] bg-[#FFF0D8]/40 p-4 text-sm leading-relaxed text-[#78695F]">
            {data.unavailableReason ??
              "Berkas rilis untuk platform ini belum tersedia saat ini."}
          </div>
        )}

        <div className="flex flex-col gap-2 text-xs leading-relaxed text-[#78695F]">
          <p>
            <strong className="font-semibold text-[#542A18]">
              Kebutuhan minimum:
            </strong>{" "}
            {spec.minRequirement}
          </p>
          {asset?.variantLabel ? (
            <p>
              <strong className="font-semibold text-[#542A18]">Varian:</strong>{" "}
              {asset.variantLabel}
            </p>
          ) : null}
        </div>

        {data.platform === "ios" ? (
          <div className="flex items-start gap-2.5 rounded-xl border border-[#C77A36]/35 bg-[#FFF0D8]/65 p-3.5 text-xs leading-relaxed text-[#542A18]">
            <Info
              className="mt-0.5 size-4 shrink-0 text-[#87451F]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">Penting tentang instalasi IPA iOS</p>
              <p className="mt-1 text-[#78695F]">
                {asset?.isUnsigned
                  ? "Berkas rilis saat ini berupa IPA belum ditandatangani (unsigned IPA). "
                  : ""}
                Instalasi IPA di iPhone/iPad bergantung pada sertifikat signing
                dan metode provisioning Apple (misalnya Xcode, AltStore, atau
                Sideloadly). Untuk distribusi Ad Hoc, hanya perangkat yang
                UDID-nya terdaftar yang dapat memasang aplikasi.
              </p>
            </div>
          </div>
        ) : null}

        {data.alternativeAssets.length > 0 ? (
          <div className="flex flex-col gap-1.5 rounded-xl border border-[#E9DED1] bg-[#FFFCF7] p-3">
            <span className="text-xs font-semibold text-[#542A18]">
              Varian lain pada rilis ini
            </span>
            <ul className="flex flex-col gap-1.5">
              {data.alternativeAssets.map((alt) => (
                <li
                  key={alt.id}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <a
                    href={alt.downloadUrl}
                    rel="noopener noreferrer"
                    className="truncate font-medium text-[#87451F] underline-offset-4 hover:underline"
                    title={alt.name}
                  >
                    {alt.variantLabel ?? alt.name}
                  </a>
                  <span className="shrink-0 text-[#78695F] tabular-nums">
                    {formatBytes(alt.size)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-2.5">
        {data.available && asset ? (
          <PrimaryButton asChild size="lg" className="w-full">
            <a href={asset.downloadUrl} rel="noopener noreferrer">
              <Download aria-hidden="true" />
              <span>
                Unduh {spec.fileExtension.toUpperCase()} ({formatBytes(asset.size)})
              </span>
            </a>
          </PrimaryButton>
        ) : (
          <SecondaryButton asChild size="lg" className="w-full">
            <a href={data.releaseUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink aria-hidden="true" />
              <span>Buka GitHub Releases</span>
            </a>
          </SecondaryButton>
        )}

        <div className="flex items-center justify-between gap-2 pt-1 text-xs">
          <Link
            href={spec.guideHref}
            className="inline-flex items-center gap-1.5 font-medium text-[#87451F] transition-colors hover:text-[#542A18]"
          >
            <BookOpen className="size-3.5" aria-hidden="true" />
            <span>Panduan Instalasi</span>
          </Link>
          <a
            href={data.releaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#78695F] transition-colors hover:text-[#542A18]"
          >
            <span>Lihat di GitHub</span>
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
