import {
  DownloadCardsSkeleton,
  LoadingSkeleton,
} from "@/components/shared/loading-skeleton";

export default function DownloadLoading() {
  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <LoadingSkeleton className="mb-6 h-5 w-40" />
        <div className="mb-10 flex flex-col gap-3 border-b border-[#E9DED1] pb-10">
          <LoadingSkeleton className="h-6 w-32 rounded-full" />
          <LoadingSkeleton className="h-10 w-80 max-w-full" />
          <LoadingSkeleton className="h-5 w-[34rem] max-w-full" />
        </div>
        <DownloadCardsSkeleton />
      </div>
    </div>
  );
}
