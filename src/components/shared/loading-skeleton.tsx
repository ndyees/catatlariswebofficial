import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function LoadingSkeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("animate-pulse rounded-xl bg-[#E8D3B5]/45", className)}
    />
  );
}

export function DownloadCardsSkeleton() {
  return (
    <div
      aria-label="Memuat informasi rilis..."
      className="grid gap-6 md:grid-cols-3"
    >
      {[0, 1, 2].map((item) => (
        <div
          key={item}
          className="flex flex-col gap-5 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6"
        >
          <div className="flex items-center justify-between">
            <LoadingSkeleton className="size-11 rounded-xl" />
            <LoadingSkeleton className="h-6 w-20 rounded-full" />
          </div>
          <div className="flex flex-col gap-2">
            <LoadingSkeleton className="h-6 w-32" />
            <LoadingSkeleton className="h-4 w-48" />
          </div>
          <div className="flex flex-col gap-2.5 border-y border-[#E9DED1] py-4">
            <LoadingSkeleton className="h-4 w-full" />
            <LoadingSkeleton className="h-4 w-5/6" />
            <LoadingSkeleton className="h-4 w-4/5" />
          </div>
          <LoadingSkeleton className="h-11 w-full rounded-xl" />
        </div>
      ))}
    </div>
  );
}
