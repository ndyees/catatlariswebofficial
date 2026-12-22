import { Inbox } from "lucide-react";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-[#E8D3B5] bg-[#FFF0D8]/35 px-6 py-12 text-center",
        className
      )}
    >
      <div className="flex size-12 items-center justify-center rounded-xl border border-[#E9DED1] bg-[#FFFFFF] text-[#87451F] shadow-warm-sm">
        {icon ?? <Inbox className="size-5" aria-hidden="true" />}
      </div>
      <div className="flex max-w-md flex-col gap-1.5">
        <h3 className="text-base font-semibold text-[#542A18]">{title}</h3>
        <p className="text-sm leading-relaxed text-[#78695F]">{description}</p>
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}
