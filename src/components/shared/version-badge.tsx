import { Tag } from "lucide-react";
import { cn } from "@/lib/utils";

interface VersionBadgeProps {
  version: string | null | undefined;
  prefix?: string;
  className?: string;
}

export function VersionBadge({
  version,
  prefix = "Versi",
  className,
}: VersionBadgeProps) {
  if (!version) return null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[#E8D3B5] bg-[#FFF0D8] px-3 py-1 text-xs font-semibold text-[#542A18] tabular-nums",
        className
      )}
    >
      <Tag className="size-3 text-[#C77A36]" aria-hidden="true" />
      <span>
        {prefix ? `${prefix} ` : ""}
        <span className="font-mono">{version}</span>
      </span>
    </span>
  );
}
