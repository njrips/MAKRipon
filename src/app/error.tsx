"use client";

import { Main } from "@/components/layout/Main";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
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
      <button
        type="button"
        onClick={() => reset()}
        className="mt-8 inline-flex min-h-11 items-center border border-line px-5 text-sm font-medium"
      >
        Try again
      </button>
    </Main>
  );
}
