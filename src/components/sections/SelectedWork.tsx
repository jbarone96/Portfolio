import { projects } from "../../data/projects";

import PageContainer from "../layout/PageContainer";
import ProjectCard from "../ui/ProjectCard";
import SectionHeading from "../ui/SectionHeading";

function SelectedWork() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  return (
    <section
      id="work"
      className="border-t border-neutral-900 py-14 md:py-24"
    >
      <PageContainer>
        <SectionHeading
          eyebrow="Selected Work"
          title="Products engineered end-to-end."
          description="A selection of full-stack applications built across interface design, application architecture, APIs, data, real-time systems, and deployment."
        />

        <div className="mt-8 md:mt-14">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
            />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export default SelectedWork;