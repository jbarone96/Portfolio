import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import { cn } from "../../utils/cn";

interface ExternalLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  showIcon?: boolean;
}

function ExternalLink({
  children,
  className,
  showIcon = true,
  ...props
}: ExternalLinkProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 text-neutral-400",
        "transition-colors duration-300 hover:text-neutral-100",
        className
      )}
      {...props}
    >
      <span>{children}</span>

      {showIcon && (
        <ArrowUpRight
          size={16}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </a>
  );
}

export default ExternalLink;