import { cn } from "../../utils/cn";

interface TechBadgeProps {
  children: string;
  className?: string;
}

function TechBadge({
  children,
  className,
}: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full",
        "border border-neutral-800",
        "bg-neutral-900/60",
        "px-3 py-1.5",
        "text-xs font-medium text-neutral-400",
        className
      )}
    >
      {children}
    </span>
  );
}

export default TechBadge;