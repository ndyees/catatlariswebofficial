export type PlatformId = "windows" | "android" | "ios";

export interface GitHubAssetRaw {
  id: number;
  name: string;
  label: string | null;
  content_type: string;
  size: number;
  download_count: number;
  browser_download_url: string;
  created_at: string;
  updated_at: string;
  digest?: string | null;
}

export interface GitHubReleaseRaw {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  created_at: string;
  published_at: string | null;
  html_url: string;
  assets: GitHubAssetRaw[];
}

export interface PlatformAssetMatchRule {
  platform: PlatformId;
  extension: ".exe" | ".apk" | ".ipa";
  /**
   * Urutan prioritas pola nama file (regex case-insensitive) ketika beberapa
   * varian dengan ekstensi sama tersedia dalam satu rilis.
   */
  preferredPatterns: RegExp[];
  /**
   * Pola yang dikecualikan agar file pendamping tidak salah dipetakan.
   */
  excludePatterns?: RegExp[];
}

export interface ReleaseAssetInfo {
  id: number;
  name: string;
  size: number;
  downloadUrl: string;
  contentType: string;
  downloadCount: number;
  sha256: string | null;
  variantLabel: string | null;
  isUnsigned: boolean;
}

export interface PlatformReleaseDownload {
  platform: PlatformId;
  available: boolean;
  version: string | null;
  tagName: string | null;
  releaseName: string | null;
  publishedAt: string | null;
  releaseUrl: string;
  releaseNotes: string | null;
  primaryAsset: ReleaseAssetInfo | null;
  alternativeAssets: ReleaseAssetInfo[];
  unavailableReason: string | null;
}

export interface ChangelogReleaseEntry {
  id: number;
  tagName: string;
  version: string;
  title: string;
  publishedAt: string | null;
  htmlUrl: string;
  prerelease: boolean;
  platforms: PlatformId[];
  body: string | null;
  assets: Array<ReleaseAssetInfo & { platform: PlatformId | null }>;
}

export type ReleaseServiceStatus =
  | "ok"
  | "empty"
  | "rate_limited"
  | "config_error"
  | "api_error";

export interface LatestDownloadsResult {
  status: ReleaseServiceStatus;
  errorMessage: string | null;
  fetchedAt: string;
  repoUrl: string;
  releasesUrl: string;
  latestVersion: string | null;
  platforms: Record<PlatformId, PlatformReleaseDownload>;
}

export interface ReleaseHistoryResult {
  status: ReleaseServiceStatus;
  errorMessage: string | null;
  fetchedAt: string;
  repoUrl: string;
  releasesUrl: string;
  releases: ChangelogReleaseEntry[];
}
