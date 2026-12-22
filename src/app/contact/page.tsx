import type { Metadata } from "next";
import Link from "next/link";
import {
  Bug,
  ExternalLink,
  Github,
  Mail,
  MessageSquareText,
} from "lucide-react";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { IssueComposer } from "@/components/contact/issue-composer";
import { CONTACT_CONFIG, GITHUB_CONFIG, getSiteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Kontak & Dukungan",
  description:
    "Hubungi pengelola Catat Laris, kirim masukan, atau laporkan bug melalui GitHub Issues resmi dan saluran dukungan yang tersedia.",
  alternates: {
    canonical: `${getSiteUrl()}/contact`,
  },
};

export default function ContactPage() {
  const emailDisplay =
    CONTACT_CONFIG.supportEmail ?? CONTACT_CONFIG.supportEmailPlaceholder;

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[{ label: "Beranda", href: "/" }, { label: "Kontak" }]}
          className="mb-6"
        />

        <div className="border-b border-[#E9DED1] pb-10">
          <SectionHeading
            as="h1"
            title="Kontak &amp; Dukungan Catat Laris"
            description="Punya pertanyaan, saran pengembangan, atau menemukan kendala teknis di aplikasi? Gunakan saluran resmi di bawah ini."
          />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Email Dukungan */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm">
            <div className="flex flex-col gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl border border-[#E8D3B5] bg-[#FFF0D8] text-[#87451F]">
                <Mail className="size-5" aria-hidden="true" />
              </div>
              <h2 className="text-base font-bold text-[#542A18]">
                Email Dukungan Resmi
              </h2>
              <p className="text-xs leading-relaxed text-[#78695F]">
                Untuk pertanyaan umum, masukan, atau korespondensi resmi terkait
                Catat Laris.
              </p>
            </div>
            <div className="border-t border-[#E9DED1] pt-3">
              {CONTACT_CONFIG.supportEmail ? (
                <a
                  href={`mailto:${CONTACT_CONFIG.supportEmail}`}
                  className="break-all text-sm font-semibold text-[#87451F] underline-offset-4 hover:underline"
                >
                  {CONTACT_CONFIG.supportEmail}
                </a>
              ) : (
                <div className="flex flex-col gap-1">
                  <code className="break-all rounded-md bg-[#FFF0D8] px-2 py-1 font-mono text-xs text-[#542A18]">
                    {emailDisplay}
                  </code>
                  <span className="text-[11px] text-[#78695F]">
                    Konfigurasikan melalui{" "}
                    <code className="font-mono">NEXT_PUBLIC_SUPPORT_EMAIL</code>.
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* GitHub Repository & Issues */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm">
            <div className="flex flex-col gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl border border-[#E8D3B5] bg-[#FFF0D8] text-[#87451F]">
                <Github className="size-5" aria-hidden="true" />
              </div>
              <h2 className="text-base font-bold text-[#542A18]">
                Repositori &amp; GitHub Issues
              </h2>
              <p className="text-xs leading-relaxed text-[#78695F]">
                Saluran utama untuk pelaporan bug teknis, pemantauan rilis, dan
                usulan fitur baru.
              </p>
            </div>
            <div className="flex flex-col gap-1.5 border-t border-[#E9DED1] pt-3 text-xs font-semibold">
              <a
                href={GITHUB_CONFIG.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#87451F] hover:text-[#542A18]"
              >
                <span>Repositori GitHub</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
              <a
                href={GITHUB_CONFIG.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#87451F] hover:text-[#542A18]"
              >
                <span>Daftar GitHub Issues</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Menu Masukan dalam Aplikasi */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm">
            <div className="flex flex-col gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl border border-[#E8D3B5] bg-[#FFF0D8] text-[#87451F]">
                <MessageSquareText className="size-5" aria-hidden="true" />
              </div>
              <h2 className="text-base font-bold text-[#542A18]">
                Menu Masukan di Aplikasi
              </h2>
              <p className="text-xs leading-relaxed text-[#78695F]">
                Pengguna aplikasi Catat Laris juga dapat mengirim kritik, saran,
                keluhan, atau laporan bug langsung dari menu{" "}
                <strong className="text-[#542A18]">Masukan</strong> di dalam
                aplikasi (memerlukan koneksi internet).
              </p>
            </div>
            <div className="border-t border-[#E9DED1] pt-3 text-xs">
              <Link
                href="/docs/troubleshooting"
                className="font-semibold text-[#87451F] hover:text-[#542A18]"
              >
                Cek panduan Troubleshooting terlebih dahulu →
              </Link>
            </div>
          </div>
        </div>

        {/* Panduan Laporan Bug + Form Validated GitHub Issue Composer */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="rounded-2xl border border-[#E9DED1] bg-[#FFF0D8]/45 p-6 lg:col-span-5">
            <div className="mb-3 flex items-center gap-2 text-[#87451F]">
              <Bug className="size-5" aria-hidden="true" />
              <h2 className="text-base font-bold text-[#542A18]">
                Panduan Melaporkan Bug
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[#542A18]/85">
              Agar kendala dapat segera direproduksi dan diperbaiki, sertakan
              informasi berikut saat membuat laporan:
            </p>
            <ol className="mt-3 flex list-decimal flex-col gap-2 pl-4 text-xs leading-relaxed text-[#542A18]/90">
              <li>
                <strong>Versi Catat Laris</strong> dan jenis perangkat yang
                dipakai (Windows 10/11, versi Android, atau versi iOS).
              </li>
              <li>
                <strong>Langkah reproduksi</strong> yang Anda lakukan sebelum
                masalah muncul.
              </li>
              <li>
                <strong>Hasil yang terjadi</strong> dibandingkan dengan perilaku
                yang diharapkan.
              </li>
              <li>
                <strong>Tangkapan layar</strong> (hindari menyertakan data
                sensitif seperti PIN atau Kode Pemulihan).
              </li>
            </ol>
          </div>

          <div className="lg:col-span-7">
            <IssueComposer
              newIssueUrl={GITHUB_CONFIG.newIssueUrl}
              supportEmail={CONTACT_CONFIG.supportEmail}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
