import { skillGroups } from "../../data/skills";

import PageContainer from "../layout/PageContainer";
import SectionHeading from "../ui/SectionHeading";
import TechBadge from "../ui/TechBadge";

function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-t border-neutral-900 py-8 md:py-16 lg:py-24"
    >
      <PageContainer>
        <SectionHeading
          eyebrow="Capabilities"
          title="Across the stack."
          description="I work across product interfaces, application logic, data, and delivery — with a strong frontend foundation and growing backend depth."
        />

        <div className="mt-8 grid gap-8 md:mt-14 lg:mt-20 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="border-t border-neutral-800 pt-5 md:pt-6"
            >
              <h3 className="text-xl font-semibold tracking-tight text-neutral-100">
                {group.title}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-400 md:mt-4">
                {group.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 md:mt-7 lg:mt-8">
                {group.skills.map((skill) => (
                  <TechBadge key={skill}>
                    {skill}
                  </TechBadge>
                ))}
              </div>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export default Capabilities;