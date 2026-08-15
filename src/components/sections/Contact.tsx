import { ArrowUpRight, Mail } from "lucide-react";

import PageContainer from "../layout/PageContainer";
import Button from "../ui/Button";

function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-neutral-900 py-16 md:py-28"
    >
      <PageContainer>
        <div className="grid gap-8 lg:grid-cols-[0.35fr_0.65fr] lg:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-500">
              Contact
            </p>
          </div>

          <div className="max-w-4xl">
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-neutral-100 sm:text-5xl md:text-6xl">
              Building something ambitious?
              <span className="mt-1 block text-neutral-400">
                I’d like to hear about it.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 md:mt-8 md:text-lg">
              I’m open to full-stack and product engineering opportunities where
              I can contribute across the stack, ship meaningful work, and help
              build products people actually want to use.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-10">
              <Button
                href="mailto:j.barone024@gmail.com"
                className="w-full sm:w-auto"
              >
                <Mail size={16} strokeWidth={1.75} />
                Email Me
              </Button>

              <Button
                href="https://github.com/jbarone96"
                variant="secondary"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto"
              >
                GitHub
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export default Contact;