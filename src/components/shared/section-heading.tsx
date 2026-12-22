import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  className?: string;
  badge?: React.ReactNode;
}

export function SectionHeading({
  title,
  description,
  align = "left",
  as: Tag = "h2",
  className,
  badge,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "mx-auto max-w-2xl items-center text-center" : "max-w-2xl",
        className
      )}
    >
      {badge ? <div>{badge}</div> : null}
      <Tag
        className={cn(
          "font-bold tracking-tight text-[#542A18] text-balance",
          Tag === "h1"
            ? "text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12]"
            : "text-2xl sm:text-3xl lg:text-[2.125rem] leading-[1.18]"
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p className="text-base sm:text-[1.0625rem] leading-relaxed text-[#78695F] text-pretty">
          {description}
        </p>
      ) : null}
    </div>
  );
}
