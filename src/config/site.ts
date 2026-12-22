export const BRAND = {
  name: "Catat Laris",
  tagline: "Catat Penjualan, Pantau Keuntungan, Kembangkan Usaha.",
  shortDescription:
    "Aplikasi kasir (POS) dan manajemen usaha gratis berkonsep offline-first untuk UMKM kuliner Indonesia.",
  longDescription:
    "Catat Laris adalah aplikasi Point of Sale (POS) dan manajemen keuangan usaha gratis berkonsep offline-first yang dirancang khusus untuk pelaku UMKM kuliner di Indonesia. Tersedia untuk Windows, Android, dan iOS melalui GitHub Releases resmi.",
} as const;

export const GITHUB_CONFIG = {
  owner: process.env.GITHUB_OWNER?.trim() || "ndyees",
  repo: process.env.GITHUB_REPO?.trim() || "catatlaris",
  get repoUrl() {
    return `https://github.com/${this.owner}/${this.repo}`;
  },
  get releasesUrl() {
    return `https://github.com/${this.owner}/${this.repo}/releases`;
  },
  get issuesUrl() {
    return `https://github.com/${this.owner}/${this.repo}/issues`;
  },
  get newIssueUrl() {
    return `https://github.com/${this.owner}/${this.repo}/issues/new`;
  },
} as const;

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return vercelProd.startsWith("http")
      ? vercelProd.replace(/\/+$/, "")
      : `https://${vercelProd.replace(/\/+$/, "")}`;
  }
  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) {
    return vercelPreview.startsWith("http")
      ? vercelPreview.replace(/\/+$/, "")
      : `https://${vercelPreview.replace(/\/+$/, "")}`;
  }
  return "http://localhost:3000";
}

export const CONTACT_CONFIG = {
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || "sandi03riandi@gmail.com",
  supportEmailPlaceholder: "sandi03riandi@gmail.com",
  legalOwner: process.env.NEXT_PUBLIC_LEGAL_OWNER?.trim() || "Sandi Riandi",
  legalOwnerPlaceholder: "Sandi Riandi",
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Fitur", href: "/features" },
  { label: "Dokumentasi", href: "/docs" },
  { label: "Changelog", href: "/changelog" },
  { label: "FAQ", href: "/faq" },
];

export const SECONDARY_NAV_ITEMS: NavItem[] = [
  { label: "Tentang", href: "/about" },
  { label: "Kontak", href: "/contact" },
  { label: "Kebijakan Privasi", href: "/privacy-policy" },
  { label: "Syarat & Ketentuan", href: "/terms" },
];

export const PLATFORM_SPECS = {
  windows: {
    id: "windows" as const,
    name: "Windows",
    fileExtension: ".exe",
    packageLabel: "Installer Windows (.exe)",
    minRequirement: "Windows 10 atau Windows 11 (64-bit / x64)",
    architectureNote: "Installer resmi 64-bit dengan opsi pintasan Desktop & Start Menu.",
    guideHref: "/docs/instalasi-windows",
  },
  android: {
    id: "android" as const,
    name: "Android",
    fileExtension: ".apk",
    packageLabel: "Paket Aplikasi Android (.apk)",
    minRequirement: "Android 6.0 (Marshmallow / API 23) atau lebih baru",
    architectureNote:
      "Direkomendasikan varian ARM64 untuk mayoritas perangkat Android modern.",
    guideHref: "/docs/instalasi-android",
  },
  ios: {
    id: "ios" as const,
    name: "iOS",
    fileExtension: ".ipa",
    packageLabel: "Paket Aplikasi iOS (.ipa)",
    minRequirement: "iOS 15.0 atau lebih baru (iPhone / iPad)",
    architectureNote:
      "Instalasi file IPA bergantung pada sertifikat signing dan metode provisioning Apple. Tidak dapat langsung dipasang oleh semua pengguna iPhone tanpa proses signing.",
    guideHref: "/docs/instalasi-ios",
  },
} as const;
