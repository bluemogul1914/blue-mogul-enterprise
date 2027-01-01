import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
  className?: string;
}

/**
 * Section heading. Left-aligned by default: centred headings are the
 * category default and cost the reader a scan.
 */
export function SectionHeading({
  title,
  subtitle,
  alignment = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-[62ch]",
        alignment === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <h2 className="text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-[15px] leading-[1.65] text-muted-foreground">{subtitle}</p>
      )}
    </div>
  );
}
