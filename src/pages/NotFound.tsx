import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import PageContainer from "../components/layout/PageContainer";

function NotFound() {
  return (
    <main className="flex min-h-screen items-center bg-neutral-950 text-neutral-100">
      <PageContainer>
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
          404
        </p>

        <h1 className="mt-6 text-5xl font-semibold tracking-tight md:text-7xl">
          Wrong turn.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">
          The page you’re looking for doesn’t exist.
        </p>

        <Link
          to="/"
          className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
        >
          <ArrowLeft size={16} strokeWidth={1.75} />
          Back home
        </Link>
      </PageContainer>
    </main>
  );
}

export default NotFound;