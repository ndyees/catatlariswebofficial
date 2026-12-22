import Link from "next/link";
import { ArrowLeft, Download, BookOpen } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/shared/button";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center py-20">
      <div className="mx-auto flex max-w-lg flex-col items-center gap-5 px-4 text-center">
        <span className="rounded-full border border-[#E8D3B5] bg-[#FFF0D8] px-3.5 py-1 font-mono text-xs font-semibold text-[#87451F]">
          404 — Halaman Tidak Ditemukan
        </span>
        <h1 className="font-[family-name:var(--font-plus-jakarta-sans)] text-3xl font-bold text-[#542A18] sm:text-4xl">
          Halaman yang Anda cari tidak tersedia
        </h1>
        <p className="text-sm leading-relaxed text-[#78695F] sm:text-base">
          Tautan mungkin telah berubah atau alamat URL keliru. Anda dapat
          kembali ke beranda, membuka pusat unduhan, atau menjelajahi
          dokumentasi Catat Laris.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <PrimaryButton asChild>
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </Link>
          </PrimaryButton>
          <SecondaryButton asChild>
            <Link href="/download">
              <Download aria-hidden="true" />
              <span>Download</span>
            </Link>
          </SecondaryButton>
          <SecondaryButton asChild>
            <Link href="/docs">
              <BookOpen aria-hidden="true" />
              <span>Dokumentasi</span>
            </Link>
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}
