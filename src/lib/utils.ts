import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatBytes(bytes: number | null | undefined): string {
  if (bytes == null || !Number.isFinite(bytes) || bytes < 0) {
    return "Ukuran tidak tersedia";
  }
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );
  const value = bytes / Math.pow(1024, exponent);
  return `${value.toFixed(exponent === 0 ? 0 : 2).replace(".", ",")} ${units[exponent]}`;
}

export function formatDateID(isoDate: string | null | undefined): string {
  if (!isoDate) return "Tanggal tidak tersedia";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Tanggal tidak tersedia";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function extractSemanticVersion(tagOrName: string | null | undefined): string {
  if (!tagOrName) return "—";
  const match = tagOrName.match(/v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)/i);
  if (match) {
    return `v${match[1]}`;
  }
  return tagOrName;
}

export function formatShortChecksum(hash: string | null | undefined): string {
  if (!hash) return "Tidak tercantum pada aset rilis";
  if (hash.length <= 20) return hash;
  return `${hash.slice(0, 12)}...${hash.slice(-8)}`;
}
