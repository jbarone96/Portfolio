import ExternalLink from "../ui/ExternalLink";
import PageContainer from "./PageContainer";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-900 py-10">
      <PageContainer>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-neutral-600">
            © {currentYear} Jordan Barone
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <ExternalLink href="https://github.com/jbarone96">
              GitHub
            </ExternalLink>

            <ExternalLink href="/resume.pdf">
              Resume
            </ExternalLink>
          </div>
        </div>
      </PageContainer>
    </footer>
  );
}

export default Footer;