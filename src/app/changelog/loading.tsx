import { LoadingSkeleton } from "@/components/shared/loading-skeleton";

export default function ChangelogLoading() {
  return (
    <div className="py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <LoadingSkeleton className="mb-6 h-5 w-40" />
        <div className="mb-10 flex flex-col gap-3 border-b border-[#E9DED1] pb-10">
          <LoadingSkeleton className="h-10 w-72 max-w-full" />
          <LoadingSkeleton className="h-5 w-[30rem] max-w-full" />
        </div>
        <div className="flex flex-col gap-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex flex-col gap-4 rounded-2xl border border-[#E9DED1] bg-[#FFFFFF] p-6"
            >
              <LoadingSkeleton className="h-6 w-48" />
              <LoadingSkeleton className="h-4 w-full" />
              <LoadingSkeleton className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
