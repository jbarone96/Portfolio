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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.6,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="grid gap-6 border-t border-neutral-900 py-8 md:gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-20"
    >
      {/* Project information */}
      <div className="flex flex-col">
        <div>
          <div className="flex items-center gap-3 text-[0.68rem] uppercase tracking-[0.16em] text-neutral-600 sm:text-xs sm:tracking-[0.18em]">
            <span className="tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span>{project.category}</span>
          </div>

          <h3 className="mt-4 text-3xl font-semibold tracking-tight text-neutral-100 lg:mt-6 lg:text-4xl">
            {project.title}
          </h3>

          <p className="mt-3 max-w-md text-base leading-relaxed text-neutral-400 lg:mt-5">
            {project.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-2 lg:mt-7">
            {project.technologies.map((technology) => (
              <TechBadge key={technology}>
                {technology}
              </TechBadge>
            ))}
          </div>
        </div>

        <div className="mt-5 lg:mt-auto lg:pt-12">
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
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-900 bg-neutral-900 lg:rounded-2xl">
          {primaryMedia.type === "video" ? (
            <>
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
              {shouldContain && (
                <img
                  src={primaryMedia.src}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
                />
              )}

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