import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, MessageSquare } from "lucide-react";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { SecondaryButton } from "@/components/shared/button";
import { FaqBrowser } from "@/components/faq/faq-browser";
import { getSiteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "FAQ — Pertanyaan yang Sering Diajukan",
  description:
    "Temukan jawaban atas pertanyaan umum mengenai Catat Laris: cara unduh, instalasi Windows/Android/iOS, penggunaan offline, pembayaran, keamanan PIN, backup, dan troubleshooting.",
  alternates: {
    canonical: `${getSiteUrl()}/faq`,
  },
};

export default function FaqPage() {
  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Beranda", href: "/" }, { label: "FAQ" }]}
          className="mb-6"
        />

        <div className="border-b border-[#E9DED1] pb-10">
          <SectionHeading
            as="h1"
            title="Pertanyaan yang Sering Diajukan (FAQ)"
            description="Kumpulan jawaban cepat untuk membantu Anda mengunduh, memasang, dan mengoperasikan Catat Laris dengan tenang."
          />
        </div>

        <div className="mt-10">
          <FaqBrowser />
        </div>

        <section className="mt-14 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#E9DED1] bg-[#FFF0D8]/50 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              Masih belum menemukan jawaban yang dicari?
            </h2>
            <p className="text-sm text-[#78695F]">
              Baca panduan langkah demi langkah di Dokumentasi atau hubungi kami
              melalui halaman Kontak.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <SecondaryButton asChild size="sm">
              <Link href="/docs">
                <BookOpen aria-hidden="true" />
                <span>Dokumentasi</span>
              </Link>
            </SecondaryButton>
            <SecondaryButton asChild size="sm">
              <Link href="/contact">
                <MessageSquare aria-hidden="true" />
                <span>Halaman Kontak</span>
              </Link>
            </SecondaryButton>
          </div>
        </section>
      </div>
    </div>
  );
}
