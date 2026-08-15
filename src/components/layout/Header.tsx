import { Menu, X } from "lucide-react";
import { useState } from "react";

import { navigation } from "../../data/navigation";
import Button from "../ui/Button";
import PageContainer from "./PageContainer";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-900/80 bg-neutral-950/85 backdrop-blur-xl">
      <PageContainer>
        <div className="flex h-16 items-center justify-between md:h-20">
          <a
            href="/"
            className="text-lg font-semibold tracking-tight text-neutral-100"
          >
            Jordan Barone
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex lg:gap-8"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-neutral-400 transition-colors duration-300 hover:text-neutral-100"
              >
                {item.label}
              </a>
            ))}

            <Button href="#contact" className="ml-1 lg:ml-2">
              Let's Talk
            </Button>
          </nav>

          <button
            type="button"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((current) => !current)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-neutral-300 transition-colors duration-300 hover:border-neutral-600 hover:text-neutral-100 md:hidden"
          >
            {isOpen ? (
              <X size={18} strokeWidth={1.75} />
            ) : (
              <Menu size={18} strokeWidth={1.75} />
            )}
          </button>
        </div>

        {isOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-neutral-900 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base text-neutral-300 transition-colors duration-300 hover:bg-neutral-900 hover:text-neutral-100"
                >
                  {item.label}
                </a>
              ))}

              <Button
                href="#contact"
                className="mt-3 w-full"
                onClick={() => setIsOpen(false)}
              >
                Let's Talk
              </Button>
            </div>
          </nav>
        )}
      </PageContainer>
    </header>
  );
}

export default Header;