import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { getAllDocsMeta } from "@/lib/docs";
import { getSiteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Dokumentasi & Panduan Penggunaan",
  description:
    "Panduan lengkap pemasangan dan penggunaan Catat Laris untuk Windows, Android, dan iOS: kasir, produk, pembayaran, refund, keuangan, inventori, keamanan PIN, dan backup.",
  alternates: {
    canonical: `${getSiteUrl()}/docs`,
  },
};

export default function DocsIndexPage() {
  const docs = getAllDocsMeta();

  const grouped = new Map<string, typeof docs>();
  for (const doc of docs) {
    const list = grouped.get(doc.category) ?? [];
    list.push(doc);
    grouped.set(doc.category, list);
  }

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Beranda", href: "/" }, { label: "Dokumentasi" }]}
          className="mb-6"
        />

        <div className="flex flex-col gap-10 lg:flex-row">
          <DocsSidebar docs={docs} />

          <div className="min-w-0 flex-1">
            <div className="border-b border-[#E9DED1] pb-8">
              <SectionHeading
                as="h1"
                title="Dokumentasi Catat Laris"
                description="Pelajari langkah instalasi, pengaturan awal, pencatatan transaksi kasir, pembukuan keuangan, keamanan PIN, hingga backup lintas perangkat."
              />
            </div>

            <div className="mt-8 flex flex-col gap-10">
              {Array.from(grouped.entries()).map(([category, items]) => (
                <section key={category} aria-label={category}>
                  <h2 className="mb-4 text-base font-bold text-[#542A18]">
                    {category}
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {items.map((doc) => (
                      <Link
                        key={doc.slug}
                        href={`/docs/${doc.slug}`}
                        className="group flex flex-col justify-between gap-3 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-5 shadow-warm-sm transition-colors hover:border-[#C77A36] hover:bg-[#FFF0D8]/30"
                      >
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center gap-2 text-[#87451F]">
                            <BookOpen className="size-4" aria-hidden="true" />
                            <span className="text-xs font-medium">
                              {doc.category}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-[#542A18]">
                            {doc.title}
                          </h3>
                          <p className="text-xs leading-relaxed text-[#78695F]">
                            {doc.description}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#87451F]">
                          <span>Baca panduan</span>
                          <ArrowRight
                            className="size-3.5 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
