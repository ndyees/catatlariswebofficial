import type {
  GitHubAssetRaw,
  PlatformAssetMatchRule,
  PlatformId,
  ReleaseAssetInfo,
} from "@/types/release";

/**
 * Aturan pencocokan aset per platform yang eksplisit & dapat dikonfigurasi.
 * Jika suatu rilis memiliki beberapa varian ekstensi yang sama (misal Android
 * arm64, universal, dan arm32), urutan `preferredPatterns` menentukan aset utama.
 */
export const PLATFORM_ASSET_RULES: Record<PlatformId, PlatformAssetMatchRule> = {
  windows: {
    platform: "windows",
    extension: ".exe",
    preferredPatterns: [
      /setup.*windows.*x64\.exe$/i,
      /windows.*x64\.exe$/i,
      /setup.*x64\.exe$/i,
      /x64\.exe$/i,
      /setup.*\.exe$/i,
      /\.exe$/i,
    ],
    excludePatterns: [/debug/i, /unins/i],
  },
  android: {
    platform: "android",
    extension: ".apk",
    preferredPatterns: [
      /android[-_.]?arm64(-v8a)?\.apk$/i,
      /arm64(-v8a)?\.apk$/i,
      /android\.apk$/i,
      /universal\.apk$/i,
      /android[-_.]?arm32|armeabi-v7a/i,
      /\.apk$/i,
    ],
    excludePatterns: [/debug/i],
  },
  ios: {
    platform: "ios",
    extension: ".ipa",
    preferredPatterns: [
      /ios(?!.*unsigned).*\.ipa$/i,
      /ios[._-]?unsigned\.ipa$/i,
      /unsigned\.ipa$/i,
      /\.ipa$/i,
    ],
    excludePatterns: [/simulator/i],
  },
};

export function detectAssetPlatform(assetName: string): PlatformId | null {
  const lower = assetName.toLowerCase();
  if (lower.endsWith(".exe")) return "windows";
  if (lower.endsWith(".apk")) return "android";
  if (lower.endsWith(".ipa")) return "ios";
  return null;
}

export function extractSha256FromAsset(
  asset: GitHubAssetRaw,
  releaseBody?: string | null
): string | null {
  if (asset.digest && typeof asset.digest === "string") {
    const trimmed = asset.digest.trim();
    if (/^sha256:[a-f0-9]{64}$/i.test(trimmed)) {
      return trimmed.slice("sha256:".length).toLowerCase();
    }
    if (/^[a-f0-9]{64}$/i.test(trimmed)) {
      return trimmed.toLowerCase();
    }
  }

  if (releaseBody) {
    const escapedName = asset.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const patterns = [
      new RegExp(`([a-f0-9]{64})\\s+\\*?${escapedName}`, "i"),
      new RegExp(`${escapedName}[^a-f0-9\\n]*([a-f0-9]{64})`, "i"),
    ];
    for (const pattern of patterns) {
      const match = releaseBody.match(pattern);
      if (match?.[1]) {
        return match[1].toLowerCase();
      }
    }
  }

  return null;
}

export function inferAssetVariantLabel(
  assetName: string,
  platform: PlatformId
): string | null {
  const lower = assetName.toLowerCase();
  if (platform === "windows") {
    if (lower.includes("x64")) return "Windows 64-bit (x64)";
    if (lower.includes("arm64")) return "Windows ARM64";
    return "Windows Installer";
  }
  if (platform === "android") {
    if (lower.includes("arm64")) return "Android ARM64 (Disarankan)";
    if (lower.includes("arm32") || lower.includes("armeabi")) {
      return "Android ARM32 (Perangkat Lama)";
    }
    if (lower.includes("universal") || /android\.apk$/i.test(lower)) {
      return "Android Universal";
    }
    return "Android APK";
  }
  if (platform === "ios") {
    if (lower.includes("unsigned")) return "Unsigned IPA (Perlu Signing)";
    return "iOS IPA";
  }
  return null;
}

export function mapRawAssetToInfo(
  asset: GitHubAssetRaw,
  platform: PlatformId,
  releaseBody?: string | null
): ReleaseAssetInfo {
  return {
    id: asset.id,
    name: asset.name,
    size: asset.size,
    downloadUrl: asset.browser_download_url,
    contentType: asset.content_type,
    downloadCount: asset.download_count,
    sha256: extractSha256FromAsset(asset, releaseBody),
    variantLabel: inferAssetVariantLabel(asset.name, platform),
    isUnsigned: /unsigned/i.test(asset.name),
  };
}

function scoreAssetForRule(assetName: string, rule: PlatformAssetMatchRule): number {
  if (!assetName.toLowerCase().endsWith(rule.extension)) {
    return -1;
  }
  if (rule.excludePatterns?.some((pattern) => pattern.test(assetName))) {
    return -1;
  }
  for (let i = 0; i < rule.preferredPatterns.length; i++) {
    if (rule.preferredPatterns[i].test(assetName)) {
      return rule.preferredPatterns.length - i;
    }
  }
  return 0;
}

export function selectPlatformAssets(
  assets: GitHubAssetRaw[],
  platform: PlatformId,
  releaseBody?: string | null
): {
  primaryAsset: ReleaseAssetInfo | null;
  alternativeAssets: ReleaseAssetInfo[];
} {
  const rule = PLATFORM_ASSET_RULES[platform];

  const scored = assets
    .map((asset) => ({
      asset,
      score: scoreAssetForRule(asset.name, rule),
    }))
    .filter((item) => item.score >= 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.asset.name.localeCompare(b.asset.name);
    });

  if (scored.length === 0) {
    return { primaryAsset: null, alternativeAssets: [] };
  }

  const mapped = scored.map((item) =>
    mapRawAssetToInfo(item.asset, platform, releaseBody)
  );

  return {
    primaryAsset: mapped[0],
    alternativeAssets: mapped.slice(1),
  };
}
