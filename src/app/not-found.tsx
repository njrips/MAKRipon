import type { Metadata } from "next";
import Link from "next/link";
import { Main } from "@/components/layout/Main";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Main className="mx-auto w-full max-w-5xl px-6 py-24">
      <p className="text-sm font-medium tracking-wide text-accent">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        This page is not on the site
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        The address does not match a published page. Work, experience,
        capabilities, decisions, and contact are the routes that exist today.
      </p>
      <ul className="mt-8 flex flex-col gap-3 text-sm sm:flex-row sm:gap-6">
        <li>
          <Link href="/" className="underline-offset-4 hover:underline">
            Home
          </Link>
        </li>
        <li>
          <Link href="/projects" className="underline-offset-4 hover:underline">
            Work
          </Link>
        </li>
        <li>
          <Link
            href="/experience"
            className="underline-offset-4 hover:underline"
          >
            Experience
          </Link>
        </li>
        <li>
          <Link
            href="/capabilities"
            className="underline-offset-4 hover:underline"
          >
            Capabilities
          </Link>
        </li>
        <li>
          <Link
            href="/decisions"
            className="underline-offset-4 hover:underline"
          >
            Decisions
          </Link>
        </li>
        <li>
          <Link href="/contact" className="underline-offset-4 hover:underline">
            Contact
          </Link>
        </li>
      </ul>
    </Main>
  );
}
