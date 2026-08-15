import { experience } from "../../data/experience";

import PageContainer from "../layout/PageContainer";
import SectionHeading from "../ui/SectionHeading";
import TechBadge from "../ui/TechBadge";

function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-neutral-900 py-8 md:py-16 lg:py-24"
    >
      <PageContainer>
        <SectionHeading
          eyebrow="Experience"
          title="Engineering in production."
          description="Building and shipping customer-facing digital experiences where performance, reliability, usability, and business outcomes all matter."
        />

        <div className="mt-8 md:mt-14 lg:mt-20">
          {experience.map((item, index) => (
            <article
              key={`${item.company}-${item.role}`}
              className="grid gap-6 border-t border-neutral-800 py-8 md:gap-8 md:py-12 lg:grid-cols-[0.35fr_0.65fr] lg:py-14"
            >
              {/* Left column */}
              <div>
                <div className="flex items-center gap-3 md:gap-4">
                  <span className="text-xs font-medium tabular-nums text-neutral-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="text-xs uppercase tracking-[0.18em] text-neutral-500">
                    {item.startDate} — {item.endDate}
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-neutral-100 md:mt-6 md:text-3xl">
                  {item.company}
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  {item.role}
                </p>
              </div>

              {/* Right column */}
              <div>
                <p className="max-w-3xl text-base leading-relaxed text-neutral-300 md:text-lg lg:text-xl">
                  {item.description}
                </p>

                {item.highlights.length > 0 && (
                  <div className="mt-6 grid gap-5 sm:grid-cols-2 md:mt-8 md:gap-8 lg:mt-10">
                    {item.highlights.map((highlight) => (
                      <div
                        key={`${highlight.value}-${highlight.text}`}
                        className="border-t border-neutral-900 pt-4 md:pt-5"
                      >
                        {highlight.value && (
                          <p className="text-2xl font-semibold tracking-tight text-neutral-100 md:text-3xl lg:text-4xl">
                            {highlight.value}
                          </p>
                        )}

                        <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-500">
                          {highlight.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {item.technologies &&
                  item.technologies.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2 md:mt-8 lg:mt-10">
                      {item.technologies.map((technology) => (
                        <TechBadge key={technology}>
                          {technology}
                        </TechBadge>
                      ))}
                    </div>
                  )}
              </div>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export default Experience;