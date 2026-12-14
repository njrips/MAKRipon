import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/content/PageIntro";
import { SectionMark } from "@/components/content/SectionMark";
import { Main } from "@/components/layout/Main";

export const metadata: Metadata = {
  title: "Page not found",
};

const routes = [
  { href: "/projects", label: "Work", mark: "work" },
  { href: "/experience", label: "Experience", mark: "experience" },
  { href: "/capabilities", label: "Capabilities", mark: "capabilities" },
  { href: "/decisions", label: "Decisions", mark: "decisions" },
  { href: "/labs", label: "Labs", mark: "labs" },
  { href: "/cv", label: "CV", mark: "cv" },
  { href: "/contact", label: "Contact", mark: "contact" },
  { href: "/universe", label: "Explore in 3D", mark: "universe" },
];

export default function NotFound() {
  return (
    <Main className="pb-16">
      <PageIntro
        eyebrow="404"
        title="This page is not on the site"
        lede="The address does not match a published page. Work, experience, capabilities, decisions, labs, CV, contact, and the optional 3D view are the routes that exist today."
      />
      <ul className="mx-auto flex w-full max-w-[76rem] flex-col gap-1 px-6 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
        {routes.map((route) => (
          <li key={route.href}>
            <Link
              href={route.href}
              className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4"
            >
              <SectionMark id={route.mark} />
              {route.label}
            </Link>
          </li>
        ))}
      </ul>
    </Main>
  );
}
