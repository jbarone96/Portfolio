import { cn } from "../../utils/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <p className="mb-3 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-neutral-500 md:mb-4 md:text-xs md:tracking-[0.2em]">
          {eyebrow}
        </p>
      )}

      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-neutral-100 sm:text-4xl md:text-5xl lg:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-400 md:mt-6 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;