import { Monitor, Smartphone, Apple } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PlatformId } from "@/types/release";

interface PlatformBadgeProps {
  platform: PlatformId;
  className?: string;
  showExtension?: boolean;
}

const PLATFORM_META: Record<
  PlatformId,
  { label: string; ext: string; icon: typeof Monitor }
> = {
  windows: { label: "Windows", ext: ".exe", icon: Monitor },
  android: { label: "Android", ext: ".apk", icon: Smartphone },
  ios: { label: "iOS", ext: ".ipa", icon: Apple },
};

export function PlatformBadge({
  platform,
  className,
  showExtension = false,
}: PlatformBadgeProps) {
  const { label, ext, icon: Icon } = PLATFORM_META[platform];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[#E9DED1] bg-[#FFF0D8]/70 px-2.5 py-1 text-xs font-medium text-[#542A18]",
        className
      )}
    >
      <Icon className="size-3.5 text-[#87451F]" aria-hidden="true" />
      <span>{label}</span>
      {showExtension ? (
        <span className="font-mono text-[11px] text-[#78695F]">{ext}</span>
      ) : null}
    </span>
  );
}
