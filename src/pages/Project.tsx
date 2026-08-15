import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router";

import Footer from "../components/layout/Footer";
import Header from "../components/layout/Header";
import PageContainer from "../components/layout/PageContainer";
import ProjectMediaCarousel from "../components/ui/ProjectMediaCarousel";
import TechBadge from "../components/ui/TechBadge";
import { projects } from "../data/projects";

function Project() {
  const { slug } = useParams();

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    return (
      <>
        <Header />

        <main className="min-h-[70vh] bg-neutral-950 text-neutral-100">
          <PageContainer className="py-24">
            <p className="text-sm uppercase tracking-[0.18em] text-neutral-500">
              Project not found
            </p>

            <h1 className="mt-6 text-5xl font-semibold tracking-tight">
              Nothing here.
            </h1>

            <Link
              to="/"
              className="mt-10 inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-neutral-100"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.75}
              />

              Back home
            </Link>
          </PageContainer>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />

      <main className="bg-neutral-950 text-neutral-100">
        {/* Project hero */}
        <section className="py-14 md:py-18">
          <PageContainer>
            {/* Back link */}
            <Link
              to="/#work"
              className="inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-neutral-100"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.75}
              />

              Selected Work
            </Link>

            {/* Hero grid */}
            <div className="mt-10 grid items-start gap-12 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16 xl:gap-20">
              {/* Project information */}
              <div>
                <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-neutral-500">
                  <span>{project.category}</span>

                  <span>·</span>

                  <span>{project.year}</span>
                </div>

                <h1 className="mt-6 text-5xl font-semibold tracking-[-0.04em] text-neutral-100 sm:text-6xl lg:text-7xl">
                  {project.title}
                </h1>

                <p className="mt-8 text-lg leading-relaxed text-neutral-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-8 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <TechBadge key={technology}>
                      {technology}
                    </TechBadge>
                  ))}
                </div>

                {/* Project links */}
                {project.links && project.links.length > 0 && (
                  <div className="mt-10 flex flex-wrap gap-5">
                    {project.links
                      .filter((link) => link.href !== "#")
                      .map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
                        >
                          {link.label}

                          <ArrowUpRight
                            size={15}
                            strokeWidth={1.75}
                          />
                        </a>
                      ))}
                  </div>
                )}
              </div>

              {/* Project media */}
              <div className="min-w-0">
                <ProjectMediaCarousel
                  media={project.media}
                />
              </div>
            </div>
          </PageContainer>
        </section>

        {/* Metrics */}
        {project.metrics && project.metrics.length > 0 && (
          <section className="border-t border-neutral-900 py-16 md:py-20">
            <PageContainer>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div
                    key={`${metric.value}-${metric.label}`}
                  >
                    <p className="text-4xl font-semibold tracking-tight text-neutral-100">
                      {metric.value}
                    </p>

                    <p className="mt-2 text-sm text-neutral-500">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </PageContainer>
          </section>
        )}

        {/* Case study */}
        {project.sections && project.sections.length > 0 && (
          <section className="border-t border-neutral-900 py-24 md:py-32">
            <PageContainer>
              <div className="space-y-20">
                {project.sections.map(
                  (section, index) => (
                    <article
                      key={section.title}
                      className="grid gap-8 lg:grid-cols-[0.35fr_0.65fr] lg:gap-20"
                    >
                      {/* Section title */}
                      <div>
                        <div className="flex items-center gap-4">
                          <span className="text-xs tabular-nums text-neutral-600">
                            {String(index + 1).padStart(
                              2,
                              "0"
                            )}
                          </span>

                          <h2 className="text-sm font-medium uppercase tracking-[0.18em] text-neutral-400">
                            {section.title}
                          </h2>
                        </div>
                      </div>

                      {/* Section content */}
                      <div className="max-w-3xl space-y-6">
                        {section.content.map(
                          (paragraph) => (
                            <p
                              key={paragraph}
                              className="text-base leading-relaxed text-neutral-400 md:text-lg"
                            >
                              {paragraph}
                            </p>
                          )
                        )}
                      </div>
                    </article>
                  )
                )}
              </div>
            </PageContainer>
          </section>
        )}

        {/* Bottom navigation */}
        <section className="border-t border-neutral-900 py-16">
          <PageContainer>
            <Link
              to="/#work"
              className="inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-neutral-100"
            >
              <ArrowLeft
                size={16}
                strokeWidth={1.75}
              />

              Back to selected work
            </Link>
          </PageContainer>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Project;