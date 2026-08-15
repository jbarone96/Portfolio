import PageContainer from "../layout/PageContainer";
import SectionHeading from "../ui/SectionHeading";

function About() {
  return (
    <section
      id="about"
      className="border-t border-neutral-900 py-8 md:py-16 lg:py-24"
    >
      <PageContainer>
        <SectionHeading
          eyebrow="About"
          title="Product-minded engineering."
        />

        <div className="mt-8 grid gap-7 md:mt-14 lg:mt-20 lg:grid-cols-[0.35fr_0.65fr] lg:gap-20">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-neutral-500 md:text-sm">
              Design → Frontend → Full Stack
            </p>
          </div>

          <div className="max-w-3xl">
            <p className="text-xl leading-relaxed tracking-tight text-neutral-200 sm:text-2xl md:text-3xl md:leading-relaxed">
              I started at the intersection of design and frontend development,
              building customer-facing experiences where usability, performance,
              and business outcomes all mattered.
            </p>

            <p className="mt-5 text-base leading-relaxed text-neutral-400 md:mt-7 md:text-lg">
              That foundation naturally expanded into full-stack engineering.
              Today, I enjoy owning products end-to-end — shaping the interface,
              designing application logic, working with APIs and data, and
              thinking through how the entire system behaves in production.
            </p>

            <p className="mt-5 text-base leading-relaxed text-neutral-400 md:mt-6 md:text-lg">
              I care about clean architecture, thoughtful user experience, and
              building software that feels polished on the surface without
              sacrificing what is happening underneath.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export default About;