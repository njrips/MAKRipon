"use client";

import Link from "next/link";
import { Main } from "@/components/layout/Main";

export default function Error({
  reset,
  retry,
}: {
  error: Error & { digest?: string };
  reset: () => void;
  retry?: () => void;
}) {
  return (
    <Main className="mx-auto w-full max-w-[76rem] px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">
        This page failed to load
      </h1>
      <p className="mt-4 max-w-xl text-muted">
        The page did not finish rendering. Nothing from the failure is shown
        here.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => (retry ? retry() : reset())}
          className="portfolio-button portfolio-button-primary"
        >
          Try again
        </button>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="portfolio-button"
        >
          Reload page
        </button>
        <Link href="/" className="portfolio-button">
          Go to home
        </Link>
        <Link href="/search/" className="portfolio-button">
          Search the site
        </Link>
      </div>
    </Main>
  );
}
