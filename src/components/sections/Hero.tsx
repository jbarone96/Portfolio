import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import PageContainer from "../layout/PageContainer";
import Button from "../ui/Button";

function Hero() {
  return (
    <section className="relative overflow-hidden lg:flex lg:min-h-[calc(100vh-5rem)] lg:items-center">
      <PageContainer className="py-14 sm:py-16 lg:py-28">
        <div className="max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-center gap-2.5 lg:mb-8"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-neutral-500 sm:text-xs sm:tracking-[0.18em]">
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
            className="max-w-5xl text-[2.75rem] font-semibold leading-[0.98] tracking-[-0.045em] text-neutral-100 sm:text-5xl md:text-6xl lg:text-[4.75rem] xl:text-[5.25rem]"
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
            className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 lg:mt-10 lg:text-lg"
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
            className="mt-7 flex flex-wrap items-center gap-3 lg:mt-10"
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