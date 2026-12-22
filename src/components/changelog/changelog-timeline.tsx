import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Calendar, Download, ExternalLink, Info, Tag } from "lucide-react";
import { PlatformBadge } from "@/components/shared/platform-badge";
import { VersionBadge } from "@/components/shared/version-badge";
import { formatBytes, formatDateID } from "@/lib/utils";
import type { ChangelogReleaseEntry } from "@/types/release";

interface ChangelogTimelineProps {
  releases: ChangelogReleaseEntry[];
}

export function ChangelogTimeline({ releases }: ChangelogTimelineProps) {
  return (
    <ol className="relative flex flex-col gap-8 border-l-2 border-[#E8D3B5] pl-6 sm:pl-8">
      {releases.map((release, index) => {
        const hasUnsignedIos = release.assets.some(
          (asset) => asset.platform === "ios" && asset.isUnsigned
        );

        return (
          <li key={release.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[33px] top-1.5 flex size-4 items-center justify-center rounded-full border-2 border-[#542A18] bg-[#FFF0D8] sm:-left-[41px]"
            />

            <article className="rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E9DED1] pb-5">
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <VersionBadge version={release.version} prefix="" />
                    {index === 0 ? (
                      <span className="rounded-full bg-[#542A18] px-2.5 py-0.5 text-xs font-semibold text-[#FFFCF7]">
                        Terbaru
                      </span>
                    ) : null}
                    {release.prerelease ? (
                      <span className="rounded-full border border-[#C77A36]/40 bg-[#FFF0D8] px-2.5 py-0.5 text-xs font-medium text-[#87451F]">
                        Pra-rilis
                      </span>
                    ) : null}
                    {release.platforms.map((platform) => (
                      <PlatformBadge key={platform} platform={platform} />
                    ))}
                  </div>

                  <h2 className="text-xl font-bold text-[#542A18]">
                    {release.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#78695F]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5 text-[#87451F]" aria-hidden="true" />
                      <span>{formatDateID(release.publishedAt)}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Tag className="size-3.5 text-[#87451F]" aria-hidden="true" />
                      <span>{release.tagName}</span>
                    </span>
                  </div>
                </div>

                <a
                  href={release.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E9DED1] bg-[#FFFCF7] px-3.5 py-2 text-xs font-semibold text-[#542A18] transition-colors hover:border-[#C77A36] hover:bg-[#FFF0D8]/60"
                >
                  <span>Buka di GitHub</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Catatan Rilis */}
              <div className="mt-5">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#78695F]">
                  Catatan Rilis GitHub
                </h3>
                {release.body ? (
                  <div className="prose-catat text-sm leading-relaxed text-[#542A18] [&_h1]:text-base [&_h1]:font-bold [&_h2]:mt-4 [&_h2]:text-sm [&_h2]:font-bold [&_h3]:mt-3 [&_h3]:text-sm [&_h3]:font-semibold [&_li]:ml-4 [&_li]:list-disc [&_p]:mb-2 [&_strong]:font-semibold [&_ul]:my-2 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {release.body}
                    </ReactMarkdown>
                  </div>
                ) : (
                  <p className="text-sm italic text-[#78695F]">
                    Tidak ada catatan rilis tambahan yang ditulis pada rilis GitHub ini.
                  </p>
                )}
              </div>

              {/* Catatan kompatibilitas */}
              {hasUnsignedIos ? (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#C77A36]/30 bg-[#FFF0D8]/55 p-3.5 text-xs leading-relaxed text-[#542A18]">
                  <Info
                    className="mt-0.5 size-4 shrink-0 text-[#87451F]"
                    aria-hidden="true"
                  />
                  <p>
                    <strong>Catatan Kompatibilitas iOS:</strong> Aset IPA pada rilis
                    ini belum ditandatangani (<em>unsigned IPA</em>) dan memerlukan
                    proses signing &amp; provisioning Apple sebelum dipasang di iPhone
                    atau iPad (iOS 15.0+).
                  </p>
                </div>
              ) : null}

              {/* Berkas Aset */}
              {release.assets.length > 0 ? (
                <div className="mt-5 border-t border-[#E9DED1] pt-4">
                  <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#78695F]">
                    Berkas Rilis ({release.assets.length})
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {release.assets.map((asset) => (
                      <li
                        key={asset.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E9DED1] bg-[#FFFCF7] px-3.5 py-2.5 text-xs"
                      >
                        <div className="flex min-w-0 flex-col gap-0.5">
                          <span className="truncate font-mono font-medium text-[#542A18]">
                            {asset.name}
                          </span>
                          <span className="text-[11px] text-[#78695F] tabular-nums">
                            {formatBytes(asset.size)}
                            {asset.sha256 ? ` • SHA-256 tersedia` : ""}
                          </span>
                        </div>
                        <a
                          href={asset.downloadUrl}
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#542A18] px-3 py-1.5 font-medium text-[#FFFCF7] transition-colors hover:bg-[#6E371E]"
                        >
                          <Download className="size-3.5" aria-hidden="true" />
                          <span>Unduh</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
