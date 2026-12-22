import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  highlight?: string;
  className?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  highlight,
  className,
}: FeatureCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col justify-between gap-4 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6 shadow-warm-sm transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#D9C4AA] hover:shadow-warm-md",
        className
      )}
    >
      <div className="flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl border border-[#E8D3B5] bg-[#FFF0D8] text-[#87451F]">
            <Icon className="size-5" aria-hidden="true" />
          </div>
          {highlight ? (
            <span className="rounded-full bg-[#F7efe4] px-2.5 py-1 text-xs font-medium text-[#78695F]">
              {highlight}
            </span>
          ) : null}
        </div>
        <h3 className="text-lg font-bold tracking-tight text-[#542A18]">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-[#78695F]">{description}</p>
      </div>
    </article>
  );
}
