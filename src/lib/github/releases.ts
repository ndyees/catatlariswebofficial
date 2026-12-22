import { fetchGitHubReleasesRaw } from "@/lib/github/client";
import {
  detectAssetPlatform,
  mapRawAssetToInfo,
  selectPlatformAssets,
} from "@/lib/github/asset-mapper";
import { extractSemanticVersion } from "@/lib/utils";
import type {
  ChangelogReleaseEntry,
  GitHubReleaseRaw,
  LatestDownloadsResult,
  PlatformId,
  PlatformReleaseDownload,
  ReleaseHistoryResult,
} from "@/types/release";

const PLATFORMS: PlatformId[] = ["windows", "android", "ios"];

function sortReleasesNewestFirst(releases: GitHubReleaseRaw[]): GitHubReleaseRaw[] {
  return [...releases].sort((a, b) => {
    const timeA = new Date(a.published_at ?? a.created_at).getTime();
    const timeB = new Date(b.published_at ?? b.created_at).getTime();
    return timeB - timeA;
  });
}

function buildUnavailablePlatform(
  platform: PlatformId,
  releasesUrl: string,
  reason: string
): PlatformReleaseDownload {
  return {
    platform,
    available: false,
    version: null,
    tagName: null,
    releaseName: null,
    publishedAt: null,
    releaseUrl: releasesUrl,
    releaseNotes: null,
    primaryAsset: null,
    alternativeAssets: [],
    unavailableReason: reason,
  };
}

function resolvePlatformDownload(
  releases: GitHubReleaseRaw[],
  platform: PlatformId,
  releasesUrl: string
): PlatformReleaseDownload {
  // Prioritaskan rilis stabil (non-prerelease), fallback ke prerelease hanya jika tidak ada rilis stabil.
  const stableReleases = releases.filter((r) => !r.prerelease);
  const candidates = stableReleases.length > 0 ? stableReleases : releases;

  for (const release of candidates) {
    const { primaryAsset, alternativeAssets } = selectPlatformAssets(
      release.assets,
      platform,
      release.body
    );

    if (primaryAsset) {
      const normalizedBody = release.body?.trim() || null;
      return {
        platform,
        available: true,
        version: extractSemanticVersion(release.tag_name || release.name),
        tagName: release.tag_name,
        releaseName: release.name || release.tag_name,
        publishedAt: release.published_at ?? release.created_at,
        releaseUrl: release.html_url,
        releaseNotes: normalizedBody,
        primaryAsset,
        alternativeAssets,
        unavailableReason: null,
      };
    }
  }

  const label =
    platform === "windows"
      ? "installer Windows (.exe)"
      : platform === "android"
        ? "paket Android (.apk)"
        : "paket iOS (.ipa)";

  return buildUnavailablePlatform(
    platform,
    releasesUrl,
    `Berkas ${label} belum tersedia pada rilis GitHub saat ini. Anda dapat memeriksa halaman GitHub Releases untuk pembaruan terbaru.`
  );
}

/**
 * Mengambil informasi unduhan terbaru untuk Windows, Android, dan iOS.
 * Mendukung baik rilis gabungan (satu tag berisi semua platform) maupun
 * rilis terpisah per platform (misal win.v1.0.0, and.v1.0.0, ios.v1.0.0).
 */
export async function getLatestDownloads(): Promise<LatestDownloadsResult> {
  const fetchedAt = new Date().toISOString();
  const result = await fetchGitHubReleasesRaw(30);

  if (result.status !== "ok") {
    const fallbackReason =
      result.status === "empty"
        ? "Belum ada rilis publik yang dipublikasikan pada repositori GitHub."
        : result.errorMessage ??
          "Informasi unduhan sedang tidak dapat dimuat dari GitHub Releases.";

    return {
      status: result.status,
      errorMessage: result.errorMessage,
      fetchedAt,
      repoUrl: result.repoUrl,
      releasesUrl: result.releasesUrl,
      latestVersion: null,
      platforms: {
        windows: buildUnavailablePlatform("windows", result.releasesUrl, fallbackReason),
        android: buildUnavailablePlatform("android", result.releasesUrl, fallbackReason),
        ios: buildUnavailablePlatform("ios", result.releasesUrl, fallbackReason),
      },
    };
  }

  const sorted = sortReleasesNewestFirst(result.releases);
  const platforms: Record<PlatformId, PlatformReleaseDownload> = {
    windows: resolvePlatformDownload(sorted, "windows", result.releasesUrl),
    android: resolvePlatformDownload(sorted, "android", result.releasesUrl),
    ios: resolvePlatformDownload(sorted, "ios", result.releasesUrl),
  };

  // Tentukan versi terbaru keseluruhan dari platform yang tersedia
  const availableVersions = PLATFORMS.map((p) => platforms[p])
    .filter((item) => item.available && item.version)
    .sort((a, b) => {
      const timeA = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const timeB = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return timeB - timeA;
    });

  const latestVersion =
    availableVersions[0]?.version ??
    extractSemanticVersion(sorted[0]?.tag_name ?? null);

  return {
    status: "ok",
    errorMessage: null,
    fetchedAt,
    repoUrl: result.repoUrl,
    releasesUrl: result.releasesUrl,
    latestVersion,
    platforms,
  };
}

/**
 * Mengambil seluruh riwayat rilis dari GitHub Releases untuk halaman /changelog.
 */
export async function getReleaseHistory(): Promise<ReleaseHistoryResult> {
  const fetchedAt = new Date().toISOString();
  const result = await fetchGitHubReleasesRaw(50);

  if (result.status !== "ok") {
    return {
      status: result.status,
      errorMessage: result.errorMessage,
      fetchedAt,
      repoUrl: result.repoUrl,
      releasesUrl: result.releasesUrl,
      releases: [],
    };
  }

  const sorted = sortReleasesNewestFirst(result.releases);

  const entries: ChangelogReleaseEntry[] = sorted.map((release) => {
    const detectedPlatforms = new Set<PlatformId>();
    const mappedAssets = release.assets.map((asset) => {
      const platform = detectAssetPlatform(asset.name);
      if (platform) {
        detectedPlatforms.add(platform);
        return {
          ...mapRawAssetToInfo(asset, platform, release.body),
          platform,
        };
      }
      return {
        id: asset.id,
        name: asset.name,
        size: asset.size,
        downloadUrl: asset.browser_download_url,
        contentType: asset.content_type,
        downloadCount: asset.download_count,
        sha256: null,
        variantLabel: null,
        isUnsigned: /unsigned/i.test(asset.name),
        platform: null,
      };
    });

    // Jika tidak ada aset, deteksi petunjuk platform dari tag
    if (detectedPlatforms.size === 0) {
      const tagLower = release.tag_name.toLowerCase();
      if (tagLower.includes("win")) detectedPlatforms.add("windows");
      if (tagLower.includes("and")) detectedPlatforms.add("android");
      if (tagLower.includes("ios")) detectedPlatforms.add("ios");
    }

    return {
      id: release.id,
      tagName: release.tag_name,
      version: extractSemanticVersion(release.tag_name || release.name),
      title: release.name?.trim() || release.tag_name,
      publishedAt: release.published_at ?? release.created_at,
      htmlUrl: release.html_url,
      prerelease: release.prerelease,
      platforms: Array.from(detectedPlatforms),
      body: release.body?.trim() || null,
      assets: mappedAssets,
    };
  });

  return {
    status: "ok",
    errorMessage: null,
    fetchedAt,
    repoUrl: result.repoUrl,
    releasesUrl: result.releasesUrl,
    releases: entries,
  };
}
