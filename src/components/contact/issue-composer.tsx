"use client";

import * as React from "react";
import { z } from "zod";
import { ExternalLink, Mail, Send } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/shared/button";

const reportSchema = z.object({
  type: z.enum(["bug", "feature", "question"]),
  platform: z.enum(["Windows", "Android", "iOS", "Website / Umum"]),
  appVersion: z.string().trim().max(32, "Versi maksimal 32 karakter."),
  subject: z
    .string()
    .trim()
    .min(5, "Judul minimal 5 karakter.")
    .max(120, "Judul maksimal 120 karakter."),
  details: z
    .string()
    .trim()
    .min(15, "Jelaskan kendala atau saran Anda minimal 15 karakter.")
    .max(2500, "Deskripsi maksimal 2500 karakter."),
});

interface IssueComposerProps {
  newIssueUrl: string;
  supportEmail: string | null;
}

export function IssueComposer({ newIssueUrl, supportEmail }: IssueComposerProps) {
  const [type, setType] = React.useState<"bug" | "feature" | "question">("bug");
  const [platform, setPlatform] = React.useState<
    "Windows" | "Android" | "iOS" | "Website / Umum"
  >("Windows");
  const [appVersion, setAppVersion] = React.useState("v1.0.0");
  const [subject, setSubject] = React.useState("");
  const [details, setDetails] = React.useState("");
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const buildValidatedPayload = () => {
    const parsed = reportSchema.safeParse({
      type,
      platform,
      appVersion,
      subject,
      details,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return null;
    }

    setErrors({});
    const prefixMap = {
      bug: "[Bug]",
      feature: "[Saran Fitur]",
      question: "[Pertanyaan]",
    } as const;

    const title = `${prefixMap[parsed.data.type]} ${parsed.data.subject}`;
    const body = [
      `### Informasi Lingkungan`,
      `- **Platform:** ${parsed.data.platform}`,
      `- **Versi Catat Laris:** ${parsed.data.appVersion || "Tidak disebutkan"}`,
      "",
      `### Deskripsi`,
      parsed.data.details,
    ].join("\n");

    return { title, body };
  };

  const handleOpenGitHubIssue = (event: React.FormEvent) => {
    event.preventDefault();
    const payload = buildValidatedPayload();
    if (!payload) return;

    const url = new URL(newIssueUrl);
    url.searchParams.set("title", payload.title);
    url.searchParams.set("body", payload.body);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  const handleOpenMailto = () => {
    if (!supportEmail) return;
    const payload = buildValidatedPayload();
    if (!payload) return;

    const mailUrl = `mailto:${encodeURIComponent(
      supportEmail
    )}?subject=${encodeURIComponent(payload.title)}&body=${encodeURIComponent(
      payload.body
    )}`;
    window.location.href = mailUrl;
  };

  return (
    <form
      onSubmit={handleOpenGitHubIssue}
      noValidate
      className="flex flex-col gap-5 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm sm:p-7"
    >
      <div>
        <h2 className="text-lg font-bold text-[#542A18]">
          Susun Laporan Bug atau Masukan
        </h2>
        <p className="mt-1 text-sm text-[#78695F]">
          Isi formulir ini untuk menyiapkan draf terstruktur lalu mengirimkannya
          secara nyata ke halaman GitHub Issues Catat Laris
          {supportEmail ? " atau aplikasi email Anda" : ""}.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="report-type"
            className="text-xs font-semibold text-[#542A18]"
          >
            Jenis Laporan
          </label>
          <select
            id="report-type"
            value={type}
            onChange={(e) =>
              setType(e.target.value as "bug" | "feature" | "question")
            }
            className="h-10 rounded-xl border border-[#E9DED1] bg-[#FFFCF7] px-3 text-sm text-[#542A18] focus:border-[#C77A36] focus:outline-none"
          >
            <option value="bug">Laporan Bug</option>
            <option value="feature">Saran Fitur</option>
            <option value="question">Pertanyaan / Bantuan</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="report-platform"
            className="text-xs font-semibold text-[#542A18]"
          >
            Platform
          </label>
          <select
            id="report-platform"
            value={platform}
            onChange={(e) =>
              setPlatform(
                e.target.value as
                  | "Windows"
                  | "Android"
                  | "iOS"
                  | "Website / Umum"
              )
            }
            className="h-10 rounded-xl border border-[#E9DED1] bg-[#FFFCF7] px-3 text-sm text-[#542A18] focus:border-[#C77A36] focus:outline-none"
          >
            <option value="Windows">Windows</option>
            <option value="Android">Android</option>
            <option value="iOS">iOS</option>
            <option value="Website / Umum">Website / Umum</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="report-version"
            className="text-xs font-semibold text-[#542A18]"
          >
            Versi Aplikasi
          </label>
          <input
            id="report-version"
            type="text"
            value={appVersion}
            onChange={(e) => setAppVersion(e.target.value)}
            placeholder="misal: v1.0.0"
            aria-invalid={Boolean(errors.appVersion)}
            className="h-10 rounded-xl border border-[#E9DED1] bg-[#FFFCF7] px-3 text-sm text-[#542A18] placeholder:text-[#78695F]/70 focus:border-[#C77A36] focus:outline-none"
          />
          {errors.appVersion ? (
            <p className="text-xs text-[#B42318]">{errors.appVersion}</p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="report-subject"
          className="text-xs font-semibold text-[#542A18]"
        >
          Judul Singkat
        </label>
        <input
          id="report-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Contoh: Struk PDF tidak terbuka saat cetak di Windows 11"
          aria-invalid={Boolean(errors.subject)}
          className="h-10 rounded-xl border border-[#E9DED1] bg-[#FFFCF7] px-3.5 text-sm text-[#542A18] placeholder:text-[#78695F]/70 focus:border-[#C77A36] focus:outline-none"
        />
        {errors.subject ? (
          <p className="text-xs text-[#B42318]">{errors.subject}</p>
        ) : null}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="report-details"
          className="text-xs font-semibold text-[#542A18]"
        >
          Detail Kendala / Saran
        </label>
        <textarea
          id="report-details"
          rows={5}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          placeholder="Tuliskan langkah yang Anda lakukan sebelum kendala terjadi, pesan error yang tampil, atau usulan perbaikan yang diharapkan..."
          aria-invalid={Boolean(errors.details)}
          className="rounded-xl border border-[#E9DED1] bg-[#FFFCF7] p-3.5 text-sm text-[#542A18] placeholder:text-[#78695F]/70 focus:border-[#C77A36] focus:outline-none"
        />
        {errors.details ? (
          <p className="text-xs text-[#B42318]">{errors.details}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <PrimaryButton type="submit">
          <Send aria-hidden="true" />
          <span>Lanjutkan ke GitHub Issues</span>
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </PrimaryButton>

        {supportEmail ? (
          <SecondaryButton type="button" onClick={handleOpenMailto}>
            <Mail aria-hidden="true" />
            <span>Buka di Aplikasi Email</span>
          </SecondaryButton>
        ) : null}
      </div>
    </form>
  );
}
