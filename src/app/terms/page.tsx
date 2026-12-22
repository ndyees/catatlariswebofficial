import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/shared/breadcrumb";
import { SectionHeading } from "@/components/shared/section-heading";
import { CONTACT_CONFIG, GITHUB_CONFIG, getSiteUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description:
    "Syarat dan ketentuan penggunaan aplikasi Catat Laris serta situs unduhan resminya.",
  alternates: {
    canonical: `${getSiteUrl()}/terms`,
  },
};

export default function TermsPage() {
  const ownerDisplay =
    CONTACT_CONFIG.legalOwner ?? CONTACT_CONFIG.legalOwnerPlaceholder;
  const emailDisplay =
    CONTACT_CONFIG.supportEmail ?? CONTACT_CONFIG.supportEmailPlaceholder;

  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Beranda", href: "/" },
            { label: "Syarat & Ketentuan" },
          ]}
          className="mb-6"
        />

        <div className="border-b border-[#E9DED1] pb-8">
          <SectionHeading
            as="h1"
            title="Syarat &amp; Ketentuan"
            description="Ketentuan penggunaan situs resmi dan aplikasi perangkat lunak Catat Laris."
          />
          <p className="mt-4 text-xs text-[#78695F]">
            Pembaruan terakhir: 22 Desember 2026
          </p>
        </div>

        <article className="mt-8 flex flex-col gap-8 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 text-sm leading-relaxed text-[#4A3A31] shadow-warm-sm sm:p-10">
          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              1. Penggunaan Aplikasi Gratis
            </h2>
            <p>
              <strong>Catat Laris</strong> disediakan secara gratis untuk
              membantu pencatatan kasir dan manajemen keuangan UMKM. Dengan
              mengunduh atau menggunakan aplikasi ini, Anda menyetujui untuk
              mematuhi ketentuan yang tercantum pada halaman ini.
            </p>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              2. Distribusi Resmi &amp; Verifikasi Berkas
            </h2>
            <p>
              Berkas instalasi resmi Catat Laris didistribusikan melalui{" "}
              <a
                href={GITHUB_CONFIG.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#87451F] underline underline-offset-4 hover:text-[#542A18]"
              >
                GitHub Releases
              </a>{" "}
              dan ditautkan dari halaman <Link href="/download" className="font-medium text-[#87451F] underline underline-offset-4">Download</Link> situs ini.
              Pengguna dianjurkan memeriksa checksum SHA-256 dan tidak
              mengunduh paket modifikasi dari sumber tidak resmi.
            </p>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              3. Ketentuan Khusus Distribusi iOS (IPA)
            </h2>
            <p>
              Paket iOS berformat <code>.ipa</code> tunduk pada kebijakan
              penandatanganan digital (<em>signing certificate</em>) dan{" "}
              <em>provisioning profile</em> dari Apple. Pengelola tidak menjamin
              bahwa berkas <code>.ipa</code> dapat langsung dipasang pada setiap
              perangkat iPhone/iPad tanpa proses signing atau pendaftaran
              perangkat yang sesuai.
            </p>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              4. Tanggung Jawab Data &amp; Pencadangan (Backup)
            </h2>
            <p>
              Karena Catat Laris menyimpan data usaha secara lokal di perangkat
              Anda, tanggung jawab atas keamanan perangkat, penyimpanan Kode
              Pemulihan PIN, kata sandi enkripsi backup, serta pelaksanaan
              pencadangan berkala sepenuhnya berada pada pengguna. Kami sangat
              menyarankan melakukan backup rutin melalui fitur{" "}
              <strong>Backup &amp; Restore</strong>.
            </p>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              5. Batasan Tanggung Jawab
            </h2>
            <p>
              Catat Laris disediakan sebagaimana adanya (<em>as is</em>) tanpa
              jaminan tersurat maupun tersirat. Pengelola berupaya menjaga
              keandalan perhitungan dan keamanan perangkat lunak, namun tidak
              bertanggung jawab atas kerugian tidak langsung, kehilangan data
              akibat kerusakan perangkat, kelalaian backup, atau kesalahan input
              pengguna. Laporan keuangan dalam aplikasi dimaksudkan sebagai alat
              bantu pembukuan UMKM dan bukan pengganti nasihat akuntan maupun
              konsultan pajak resmi.
            </p>
          </section>

          <section className="flex flex-col gap-2.5">
            <h2 className="text-lg font-bold text-[#542A18]">
              6. Perubahan Ketentuan &amp; Identitas Pengelola
            </h2>
            <p>
              Ketentuan ini dapat diperbarui sewaktu-waktu seiring perkembangan
              fitur dan rilis Catat Laris.
            </p>
            <div className="rounded-xl border border-[#E9DED1] bg-[#FFFCF7] p-4 text-xs">
              <p>
                <strong className="text-[#542A18]">Pengelola / Pemilik:</strong>{" "}
                <span>{ownerDisplay}</span>
              </p>
              <p className="mt-1.5">
                <strong className="text-[#542A18]">Kontak Resmi:</strong>{" "}
                <span>{emailDisplay}</span>
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
