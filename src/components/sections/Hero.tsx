import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import PageContainer from "../layout/PageContainer";
import Button from "../ui/Button";

function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden">
      <PageContainer className="py-20 md:py-28">
        <div className="max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex items-center gap-2.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
              Available for new opportunities
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-neutral-100 sm:text-6xl md:text-7xl lg:text-[4.75rem] xl:text-[5.25rem]"
          >
            I build products
            <span className="block text-neutral-400">
              from interface to infrastructure.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-8 max-w-2xl text-base leading-relaxed text-neutral-400 md:mt-10 md:text-lg"
          >
            Full-stack engineer focused on building polished, performant
            applications across the stack — from product interfaces and
            frontend architecture to APIs, data, and backend systems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Button href="#work">
              View Selected Work
              <ArrowDown size={16} strokeWidth={1.75} />
            </Button>

            <Button
              href="/resume.pdf"
              variant="secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <ArrowUpRight size={16} strokeWidth={1.75} />
            </Button>
          </motion.div>
        </div>
      </PageContainer>
    </section>
  );
}

export default Hero;