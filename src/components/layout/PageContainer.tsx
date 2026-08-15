import type { ReactNode } from "react";

import { cn } from "../../utils/cn";

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

function PageContainer({
  children,
  className,
}: PageContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[var(--page-max-width)] px-5 sm:px-6 md:px-10 lg:px-16",
        className
      )}
    >
      {children}
    </div>
  );
}

export default PageContainer;