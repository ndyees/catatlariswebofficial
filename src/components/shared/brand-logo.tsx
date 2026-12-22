import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: number;
  showWordmark?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  size = 36,
  showWordmark = true,
  showTagline = false,
  className,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/images/logo.webp"
        alt="Logo Catat Laris"
        width={size}
        height={size}
        priority
        className="shrink-0 rounded-xl border border-[#E9DED1]/80 shadow-warm-sm"
      />
      {showWordmark ? (
        <span className="flex flex-col">
          <span className="font-[family-name:var(--font-plus-jakarta-sans)] text-base font-bold tracking-tight text-[#542A18] leading-tight">
            Catat Laris
          </span>
          {showTagline ? (
            <span className="text-[11px] font-medium text-[#78695F] leading-tight">
              Kasir &amp; Pembukuan UMKM
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
