import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import type { ProjectMedia } from "../../types/project";

interface ProjectMediaCarouselProps {
  media: ProjectMedia[];
}

function ProjectMediaCarousel({
  media,
}: ProjectMediaCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!media.length) {
    return null;
  }

  const activeMedia = media[activeIndex];

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? media.length - 1 : current - 1
    );
  };

  const goToNext = () => {
    setActiveIndex((current) =>
      current === media.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div className="w-full">
      {/* Fixed 16:9 media viewport */}
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-neutral-900 bg-neutral-900">
        {/* Media centering wrapper */}
        <div className="absolute inset-0 flex items-center justify-center">
          {activeMedia.type === "video" ? (
            <video
              key={activeMedia.src}
              src={activeMedia.src}
              poster={activeMedia.poster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="block h-auto w-auto max-h-full max-w-full"
            />
          ) : (
            <img
              key={activeMedia.src}
              src={activeMedia.src}
              alt={activeMedia.alt}
              className="block h-auto w-auto max-h-full max-w-full"
            />
          )}
        </div>

        {/* Previous */}
        {media.length > 1 && (
          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Previous project media"
            className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85"
          >
            <ChevronLeft
              size={22}
              strokeWidth={1.75}
            />
          </button>
        )}

        {/* Next */}
        {media.length > 1 && (
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next project media"
            className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85"
          >
            <ChevronRight
              size={22}
              strokeWidth={1.75}
            />
          </button>
        )}
      </div>

      {/* Media metadata */}
      <div className="mt-5 flex items-center justify-between gap-6">
        <div className="flex min-w-0 items-center gap-4">
          <span className="shrink-0 text-sm tabular-nums text-neutral-600">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(media.length).padStart(2, "0")}
          </span>

          {activeMedia.label && (
            <p className="truncate text-sm text-neutral-400">
              {activeMedia.label}
            </p>
          )}
        </div>

        {/* Indicators */}
        {media.length > 1 && (
          <div className="flex shrink-0 items-center gap-2">
            {media.map((item, index) => (
              <button
                key={`${item.src}-${index}`}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View project media ${index + 1}`}
                aria-current={
                  activeIndex === index ? "true" : undefined
                }
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? "w-7 bg-neutral-100"
                    : "w-2 bg-neutral-700 hover:bg-neutral-500"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectMediaCarousel;