import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import {
  BRAND,
  GITHUB_CONFIG,
  PRIMARY_NAV_ITEMS,
  SECONDARY_NAV_ITEMS,
} from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E9DED1] bg-[#FFF0D8]/45">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Link href="/" className="w-fit">
              <BrandLogo size={40} showTagline />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#78695F]">
              {BRAND.shortDescription}
            </p>
            <p className="text-xs font-medium text-[#87451F]">
              {BRAND.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-2">
            <h2 className="text-sm font-semibold text-[#542A18]">Navigasi</h2>
            <ul className="flex flex-col gap-2 text-sm text-[#78695F]">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#542A18]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-3">
            <h2 className="text-sm font-semibold text-[#542A18]">Unduhan</h2>
            <ul className="flex flex-col gap-2 text-sm text-[#78695F]">
              <li>
                <Link
                  href="/download#windows"
                  className="transition-colors hover:text-[#542A18]"
                >
                  Catat Laris untuk Windows (.exe)
                </Link>
              </li>
              <li>
                <Link
                  href="/download#android"
                  className="transition-colors hover:text-[#542A18]"
                >
                  Catat Laris untuk Android (.apk)
                </Link>
              </li>
              <li>
                <Link
                  href="/download#ios"
                  className="transition-colors hover:text-[#542A18]"
                >
                  Catat Laris untuk iOS (.ipa)
                </Link>
              </li>
              <li>
                <a
                  href={GITHUB_CONFIG.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#542A18]"
                >
                  <span>GitHub Releases</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-3">
            <h2 className="text-sm font-semibold text-[#542A18]">
              Informasi &amp; Dukungan
            </h2>
            <ul className="flex flex-col gap-2 text-sm text-[#78695F]">
              {SECONDARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#542A18]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={GITHUB_CONFIG.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#542A18]"
                >
                  <span>GitHub Repositori</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E9DED1] pt-6 text-xs text-[#78695F] sm:flex-row sm:items-center">
          <p>&copy; {year} Catat Laris. Seluruh hak cipta dilindungi.</p>
          <p>
            Unduhan resmi Catat Laris disediakan secara gratis melalui{" "}
            <a
              href={GITHUB_CONFIG.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#87451F] underline-offset-4 hover:underline"
            >
              GitHub Releases
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
