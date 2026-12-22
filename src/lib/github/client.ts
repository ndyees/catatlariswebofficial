import { z } from "zod";
import type { GitHubReleaseRaw, ReleaseServiceStatus } from "@/types/release";

const githubEnvSchema = z.object({
  owner: z
    .string()
    .trim()
    .min(1, "GITHUB_OWNER wajib diisi.")
    .regex(/^[A-Za-z0-9_.-]+$/, "Format GITHUB_OWNER tidak valid."),
  repo: z
    .string()
    .trim()
    .min(1, "GITHUB_REPO wajib diisi.")
    .regex(/^[A-Za-z0-9_.-]+$/, "Format GITHUB_REPO tidak valid."),
  token: z.string().trim().optional(),
  revalidateSeconds: z.coerce.number().int().min(30).max(86400).default(300),
});

export interface GitHubEnvConfig {
  owner: string;
  repo: string;
  token?: string;
  revalidateSeconds: number;
  repoUrl: string;
  releasesUrl: string;
}

export function getValidatedGitHubConfig():
  | { ok: true; config: GitHubEnvConfig }
  | { ok: false; message: string; fallbackRepoUrl: string; fallbackReleasesUrl: string } {
  const rawOwner = process.env.GITHUB_OWNER ?? "ndyees";
  const rawRepo = process.env.GITHUB_REPO ?? "catatlaris";

  const parsed = githubEnvSchema.safeParse({
    owner: rawOwner,
    repo: rawRepo,
    token: process.env.GITHUB_TOKEN || undefined,
    revalidateSeconds: process.env.GITHUB_REVALIDATE_SECONDS || 300,
  });

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Konfigurasi GitHub tidak valid.";
    return {
      ok: false,
      message: `Konfigurasi lingkungan GitHub tidak valid: ${firstIssue}`,
      fallbackRepoUrl: "https://github.com/ndyees/catatlaris",
      fallbackReleasesUrl: "https://github.com/ndyees/catatlaris/releases",
    };
  }

  const { owner, repo, token, revalidateSeconds } = parsed.data;
  return {
    ok: true,
    config: {
      owner,
      repo,
      token,
      revalidateSeconds,
      repoUrl: `https://github.com/${owner}/${repo}`,
      releasesUrl: `https://github.com/${owner}/${repo}/releases`,
    },
  };
}

const githubAssetSchema = z.object({
  id: z.number(),
  name: z.string(),
  label: z.string().nullable().optional().default(null),
  content_type: z.string().default("application/octet-stream"),
  size: z.number().nonnegative(),
  download_count: z.number().nonnegative().default(0),
  browser_download_url: z.string().url(),
  created_at: z.string(),
  updated_at: z.string(),
  digest: z.string().nullable().optional(),
});

const githubReleaseSchema = z.object({
  id: z.number(),
  tag_name: z.string(),
  name: z.string().nullable().optional().default(null),
  body: z.string().nullable().optional().default(null),
  draft: z.boolean().default(false),
  prerelease: z.boolean().default(false),
  created_at: z.string(),
  published_at: z.string().nullable().optional().default(null),
  html_url: z.string().url(),
  assets: z.array(githubAssetSchema).default([]),
});

const githubReleaseListSchema = z.array(githubReleaseSchema);

export interface GitHubFetchResult {
  status: ReleaseServiceStatus;
  releases: GitHubReleaseRaw[];
  errorMessage: string | null;
  repoUrl: string;
  releasesUrl: string;
}

export async function fetchGitHubReleasesRaw(perPage = 30): Promise<GitHubFetchResult> {
  const envResult = getValidatedGitHubConfig();
  if (!envResult.ok) {
    return {
      status: "config_error",
      releases: [],
      errorMessage: envResult.message,
      repoUrl: envResult.fallbackRepoUrl,
      releasesUrl: envResult.fallbackReleasesUrl,
    };
  }

  const { owner, repo, token, revalidateSeconds, repoUrl, releasesUrl } = envResult.config;
  const endpoint = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(
    repo
  )}/releases?per_page=${Math.min(Math.max(perPage, 1), 100)}`;

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "User-Agent": "CatatLarisWeb/1.0 (+https://github.com/ndyees/catatlaris)",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(endpoint, {
      headers,
      next: { revalidate: revalidateSeconds },
      signal: AbortSignal.timeout(8000),
    });

    if (response.status === 403 || response.status === 429) {
      const remaining = response.headers.get("x-ratelimit-remaining");
      if (remaining === "0" || response.status === 429) {
        return {
          status: "rate_limited",
          releases: [],
          errorMessage:
            "Batas permintaan GitHub API sementara tercapai. Anda tetap dapat mengunduh langsung melalui halaman GitHub Releases.",
          repoUrl,
          releasesUrl,
        };
      }
    }

    if (response.status === 404) {
      return {
        status: "api_error",
        releases: [],
        errorMessage:
          "Repositori GitHub atau daftar rilis tidak ditemukan. Periksa pengaturan GITHUB_OWNER dan GITHUB_REPO.",
        repoUrl,
        releasesUrl,
      };
    }

    if (!response.ok) {
      return {
        status: "api_error",
        releases: [],
        errorMessage: `Gagal mengambil data rilis dari GitHub (HTTP ${response.status}). Silakan coba lagi atau buka GitHub Releases secara langsung.`,
        repoUrl,
        releasesUrl,
      };
    }

    const json: unknown = await response.json();
    const parsed = githubReleaseListSchema.safeParse(json);

    if (!parsed.success) {
      return {
        status: "api_error",
        releases: [],
        errorMessage:
          "Format respons dari GitHub Releases tidak sesuai harapan. Silakan buka halaman GitHub Releases secara langsung.",
        repoUrl,
        releasesUrl,
      };
    }

    const published = parsed.data.filter((release) => !release.draft);

    if (published.length === 0) {
      return {
        status: "empty",
        releases: [],
        errorMessage: null,
        repoUrl,
        releasesUrl,
      };
    }

    return {
      status: "ok",
      releases: published,
      errorMessage: null,
      repoUrl,
      releasesUrl,
    };
  } catch {
    return {
      status: "api_error",
      releases: [],
      errorMessage:
        "Tidak dapat terhubung ke GitHub API saat ini. Periksa koneksi jaringan atau buka halaman GitHub Releases secara langsung.",
      repoUrl,
      releasesUrl,
    };
  }
}
