import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { DocsMarkdown } from "@/components/docs/docs-markdown";
import { getAdjacentDocs, getAllDocsMeta, getDocBySlug } from "@/lib/docs";
import { getSiteUrl } from "@/config/site";

interface DocArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllDocsMeta().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: DocArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    return {
      title: "Panduan Tidak Ditemukan",
    };
  }

  return {
    title: `${doc.title} — Dokumentasi`,
    description: doc.description,
    alternates: {
      canonical: `${getSiteUrl()}/docs/${doc.slug}`,
    },
  };
}

export default async function DocArticlePage({ params }: DocArticlePageProps) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  const allDocs = getAllDocsMeta();
  const { prev, next } = getAdjacentDocs(slug);

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Beranda", href: "/" },
            { label: "Dokumentasi", href: "/docs" },
            { label: doc.title },
          ]}
          className="mb-6"
        />

        <div className="flex flex-col gap-10 lg:flex-row">
          <DocsSidebar docs={allDocs} activeSlug={doc.slug} />

          <article className="min-w-0 flex-1">
            <div className="rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm sm:p-10">
              <header className="mb-8 border-b border-[#E9DED1] pb-6">
                <span className="inline-block rounded-full bg-[#FFF0D8] px-3 py-1 text-xs font-semibold text-[#87451F]">
                  {doc.category}
                </span>
                <h1 className="mt-3 font-[family-name:var(--font-plus-jakarta-sans)] text-2xl font-bold tracking-tight text-[#542A18] sm:text-3xl">
                  {doc.title}
                </h1>
                {doc.description ? (
                  <p className="mt-2.5 text-base leading-relaxed text-[#78695F]">
                    {doc.description}
                  </p>
                ) : null}
              </header>

              <DocsMarkdown content={doc.content} />
            </div>

            {/* Navigasi Artikel Sebelumnya / Berikutnya */}
            <nav
              aria-label="Navigasi artikel dokumentasi"
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              {prev ? (
                <Link
                  href={`/docs/${prev.slug}`}
                  className="group flex flex-col gap-1 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-5 transition-colors hover:border-[#C77A36] hover:bg-[#FFF0D8]/35"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#78695F]">
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    <span>Sebelumnya</span>
                  </span>
                  <span className="text-sm font-bold text-[#542A18]">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {next ? (
                <Link
                  href={`/docs/${next.slug}`}
                  className="group flex flex-col items-end gap-1 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-5 text-right transition-colors hover:border-[#C77A36] hover:bg-[#FFF0D8]/35"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#78695F]">
                    <span>Berikutnya</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold text-[#542A18]">
                    {next.title}
                  </span>
                </Link>
              ) : null}
            </nav>
          </article>
        </div>
      </div>
    </div>
  );
}
