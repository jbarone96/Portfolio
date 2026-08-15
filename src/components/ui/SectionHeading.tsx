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
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
          {eyebrow}
        </p>
      )}

      <h2 className="text-4xl font-semibold tracking-tight text-neutral-100 md:text-5xl lg:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;