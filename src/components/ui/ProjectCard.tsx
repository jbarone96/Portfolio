import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router";

import type { Project } from "../../types/project";
import TechBadge from "./TechBadge";

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  const primaryMedia = project.media[0];

  if (!primaryMedia) {
    return null;
  }

  const shouldContain = primaryMedia.fit === "contain";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="grid gap-10 border-t border-neutral-900 py-16 md:grid-cols-[0.8fr_1.2fr] md:gap-14 md:py-20 lg:gap-20"
    >
      {/* Project information */}
      <div className="flex flex-col">
        <div>
          <div className="flex items-center gap-4 text-xs uppercase tracking-[0.18em] text-neutral-600">
            <span className="tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span>{project.category}</span>
          </div>

          <h3 className="mt-6 text-3xl font-semibold tracking-tight text-neutral-100 md:text-4xl">
            {project.title}
          </h3>

          <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-400">
            {project.shortDescription}
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <TechBadge key={technology}>
                {technology}
              </TechBadge>
            ))}
          </div>
        </div>

        <div className="mt-10 md:mt-auto md:pt-12">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-neutral-100"
          >
            View Case Study

            <ArrowUpRight
              size={15}
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </div>

      {/* Project media */}
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`View ${project.title} case study`}
        className="group block"
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-neutral-900 bg-neutral-900">
          {primaryMedia.type === "video" ? (
            <>
              {/* Blurred fill behind contained video */}
              {shouldContain && (
                <video
                  src={primaryMedia.src}
                  muted
                  loop
                  playsInline
                  autoPlay
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
                />
              )}

              {/* Actual video */}
              <video
                src={primaryMedia.src}
                poster={primaryMedia.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className={`relative z-10 h-full w-full ${
                  shouldContain
                    ? "object-contain"
                    : "object-cover object-top"
                }`}
              />
            </>
          ) : (
            <>
              {/* Blurred fill behind contained image */}
              {shouldContain && (
                <img
                  src={primaryMedia.src}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
                />
              )}

              {/* Actual image */}
              <img
                src={primaryMedia.src}
                alt={primaryMedia.alt}
                loading="lazy"
                className={`relative z-10 h-full w-full ${
                  shouldContain
                    ? "object-contain"
                    : "object-cover object-top"
                } transition-transform duration-500 ease-out group-hover:scale-[1.01]`}
              />
            </>
          )}
        </div>
      </Link>
    </motion.article>
  );
}

export default ProjectCard;